#!/usr/bin/env node

/**
 * Load Testing Script
 * ===================
 *
 * Performance load test using native Node.js fetch API (no external dependencies)
 * Tests server performance under load with concurrent requests
 *
 * Features:
 * - Configurable concurrency level
 * - Automatic server startup/shutdown
 * - Detailed performance metrics (latency, throughput, error rate)
 * - Results table output
 * - Support for GET and POST requests
 *
 * Usage:
 * node tests/performance/load-test.js
 */

import http from 'http';
import app from '../../server/index.js';

// ============================================================================
// CONFIGURATION
// ============================================================================

const SERVER_PORT = 3000;
const BASE_URL = `http://localhost:${SERVER_PORT}`;

// Load test scenarios
const testScenarios = [
  {
    name: 'GET /api/products',
    url: '/api/products',
    method: 'GET',
    concurrency: 10,
    totalRequests: 100
  },
  {
    name: 'GET /health',
    url: '/health',
    method: 'GET',
    concurrency: 20,
    totalRequests: 200
  },
  {
    name: 'POST /api/cart (add item)',
    url: '/api/cart/1/items',
    method: 'POST',
    body: JSON.stringify({ productId: 1, quantity: 1 }),
    headers: { 'Content-Type': 'application/json' },
    concurrency: 5,
    totalRequests: 50
  }
];

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Send a single HTTP request and measure response time
 * เส้นทางทดสอบปกติ - ส่งคำขอเดียวและวัดเวลา
 */
async function sendRequest(scenario) {
  const startTime = Date.now();
  let status = 0;
  let error = null;

  try {
    const response = await fetch(`${BASE_URL}${scenario.url}`, {
      method: scenario.method,
      headers: scenario.headers || { 'Content-Type': 'application/json' },
      body: scenario.body
    });
    status = response.status;
  } catch (err) {
    error = err.message;
  }

  const endTime = Date.now();
  const duration = endTime - startTime;

  return {
    duration,
    status,
    error,
    success: !error && status >= 200 && status < 300
  };
}

/**
 * Calculate statistics from array of numbers
 * คำนวณสถิติ - min, max, average, p95, p99
 */
function calculateStats(values) {
  if (values.length === 0) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((a, b) => a + b, 0);

  return {
    min: sorted[0],
    max: sorted[sorted.length - 1],
    avg: Math.round(sum / values.length),
    p50: sorted[Math.floor(sorted.length * 0.50)],
    p95: sorted[Math.floor(sorted.length * 0.95)],
    p99: sorted[Math.floor(sorted.length * 0.99)]
  };
}

/**
 * Run load test scenario
 * รันการทดสอบโหลดสำหรับสถานการณ์หนึ่ง
 */
async function runLoadTest(scenario) {
  console.log(`\n>>> Starting load test: ${scenario.name}`);
  console.log(`    URL: ${scenario.method} ${scenario.url}`);
  console.log(`    Concurrency: ${scenario.concurrency}, Total Requests: ${scenario.totalRequests}`);

  const results = [];
  const startTime = Date.now();

  // Send requests in batches of `concurrency`
  for (let i = 0; i < scenario.totalRequests; i += scenario.concurrency) {
    const batch = [];
    const batchSize = Math.min(scenario.concurrency, scenario.totalRequests - i);

    // Create batch of concurrent requests
    for (let j = 0; j < batchSize; j++) {
      batch.push(sendRequest(scenario));
    }

    // Wait for batch to complete
    const batchResults = await Promise.all(batch);
    results.push(...batchResults);

    // Show progress
    const completed = Math.min(i + scenario.concurrency, scenario.totalRequests);
    process.stdout.write(`\r    Progress: ${completed}/${scenario.totalRequests}`);
  }

  const endTime = Date.now();
  const totalTime = endTime - startTime;

  // Process results
  const successResults = results.filter(r => r.success);
  const errorResults = results.filter(r => !r.success);
  const durations = successResults.map(r => r.duration);
  const stats = calculateStats(durations);

  return {
    name: scenario.name,
    totalRequests: scenario.totalRequests,
    successfulRequests: successResults.length,
    failedRequests: errorResults.length,
    successRate: ((successResults.length / scenario.totalRequests) * 100).toFixed(2),
    totalTime,
    requestsPerSecond: (scenario.totalRequests / (totalTime / 1000)).toFixed(2),
    stats
  };
}

/**
 * Print results in table format
 * พิมพ์ผลลัพธ์ในรูปแบบตาราง
 */
function printResults(testResults) {
  console.log('\n\n' + '='.repeat(100));
  console.log('LOAD TEST RESULTS');
  console.log('='.repeat(100));

  // Header row
  console.log('\nTest Scenario Summary:');
  console.log('-'.repeat(100));
  console.log(
    'Scenario'.padEnd(40) +
    'Status'.padEnd(12) +
    'Requests'.padEnd(12) +
    'Throughput'.padEnd(15) +
    'Avg (ms)'.padEnd(12)
  );
  console.log('-'.repeat(100));

  // Data rows
  testResults.forEach(result => {
    const statusIcon = result.failedRequests === 0 ? '✓' : '✗';
    const status = `${statusIcon} ${result.successRate}%`;

    console.log(
      result.name.substring(0, 40).padEnd(40) +
      status.padEnd(12) +
      `${result.successfulRequests}/${result.totalRequests}`.padEnd(12) +
      `${result.requestsPerSecond} req/s`.padEnd(15) +
      `${result.stats.avg}ms`.padEnd(12)
    );
  });

  // Detailed metrics
  console.log('\n' + '-'.repeat(100));
  console.log('Detailed Latency Metrics:');
  console.log('-'.repeat(100));
  console.log(
    'Scenario'.padEnd(40) +
    'Min (ms)'.padEnd(12) +
    'p50 (ms)'.padEnd(12) +
    'p95 (ms)'.padEnd(12) +
    'p99 (ms)'.padEnd(12) +
    'Max (ms)'.padEnd(12)
  );
  console.log('-'.repeat(100));

  testResults.forEach(result => {
    if (result.stats) {
      console.log(
        result.name.substring(0, 40).padEnd(40) +
        `${result.stats.min}`.padEnd(12) +
        `${result.stats.p50}`.padEnd(12) +
        `${result.stats.p95}`.padEnd(12) +
        `${result.stats.p99}`.padEnd(12) +
        `${result.stats.max}`.padEnd(12)
      );
    }
  });

  console.log('\n' + '='.repeat(100));
  console.log('Legend:');
  console.log('  ✓ = All requests succeeded');
  console.log('  ✗ = Some requests failed');
  console.log('  p50 = 50th percentile (median response time)');
  console.log('  p95 = 95th percentile (slow requests)');
  console.log('  p99 = 99th percentile (very slow requests)');
  console.log('='.repeat(100) + '\n');
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================

async function main() {
  let server = null;

  try {
    console.log('Starting performance load tests...\n');

    // Start server
    console.log(`Starting server on port ${SERVER_PORT}...`);
    server = app.listen(SERVER_PORT, () => {
      console.log(`✓ Server started successfully\n`);
    });

    // Wait for server to be ready
    await new Promise(resolve => setTimeout(resolve, 500));

    // Run all test scenarios
    const allResults = [];
    for (const scenario of testScenarios) {
      const result = await runLoadTest(scenario);
      allResults.push(result);
    }

    // Print final results
    printResults(allResults);

  } catch (error) {
    console.error('Error during load testing:', error);
    process.exit(1);
  } finally {
    // Clean up
    if (server) {
      console.log('Stopping server...');
      server.close(() => {
        console.log('Server stopped');
        process.exit(0);
      });

      // Force exit after 2 seconds
      setTimeout(() => {
        console.log('Force exiting...');
        process.exit(0);
      }, 2000);
    }
  }
}

// Run the test
main();

/**
 * EXAMPLE OUTPUT:
 *
 * ====================================================================================================
 * LOAD TEST RESULTS
 * ====================================================================================================
 *
 * Test Scenario Summary:
 * ----------------------------------------------------------------------------------------------------
 * Scenario                                Status       Requests    Throughput      Avg (ms)
 * ----------------------------------------------------------------------------------------------------
 * GET /api/products                       ✓ 100.00%    100/100     45.87 req/s     23ms
 * GET /health                             ✓ 100.00%    200/200     178.57 req/s    4ms
 * POST /api/cart (add item)               ✓ 100.00%    50/50       38.46 req/s     26ms
 *
 * ----------------------------------------------------------------------------------------------------
 * Detailed Latency Metrics:
 * ----------------------------------------------------------------------------------------------------
 * Scenario                                Min (ms)     p50 (ms)     p95 (ms)     p99 (ms)     Max (ms)
 * ----------------------------------------------------------------------------------------------------
 * GET /api/products                       15           22           35           42           51
 * GET /health                             1            3            6            8            15
 * POST /api/cart (add item)               18           25           40           48           62
 *
 * ====================================================================================================
 * Legend:
 *   ✓ = All requests succeeded
 *   ✗ = Some requests failed
 *   p50 = 50th percentile (median response time)
 *   p95 = 95th percentile (slow requests)
 *   p99 = 99th percentile (very slow requests)
 * ====================================================================================================
 */
