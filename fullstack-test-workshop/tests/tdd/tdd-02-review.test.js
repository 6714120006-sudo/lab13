// ==========================================
// 🎯 TDD Lab 2: Product Review Feature
// ==========================================
//
// วัตถุประสงค์ (Goal):
// Implement product review functions ใน server/data/store.js
// เพื่อให้ user สามารถ review/rate products ได้
//
// 📋 วิธีทำ (How to do TDD):
// 1. รัน test → FAIL ทั้งหมด
// 2. implement ฟังก์ชันทีละตัว
// 3. รัน test → PASS ทีละตัว
// 4. refactor เมื่อทั้งหมด PASS
//
// 🎁 ฟังก์ชันที่ต้อง implement:
// - addReview(productId, userId, rating, comment)  → Add review for product
// - getReviews(productId)                           → Get all reviews for product
// - getAverageRating(productId)                     → Calculate avg rating
// - removeReview(reviewId)                          → Delete a review
// - getUserReview(productId, userId)                → Get specific user's review
//
// 📋 Business Rules:
// - Rating ต้อง 1-5 (integer)
// - Comment ต้อง <= 500 characters
// - One review per user per product (update old review if exists)
// - Reviews ต้องมี: id, productId, userId, rating, comment, timestamp
// - Average rating ต้อง round ไป 1 decimal place (เช่น 4.5)
// - Comment ต้อง sanitized (no HTML)
//
// 💡 Data Structure:
// let reviews = [
//   {
//     id: 1,
//     productId: 1,
//     userId: 'user-1',
//     rating: 5,
//     comment: 'Great product!',
//     createdAt: timestamp
//   },
//   ...
// ]

import { describe, it, expect, beforeEach } from 'vitest'

// TODO: Import these functions from server/data/store.js
// import {
//   addReview,
//   getReviews,
//   getAverageRating,
//   removeReview,
//   getUserReview
// } from '../../server/data/store.js'

describe('TDD 2: Product Review Feature', () => {
  beforeEach(() => {
    // 💡 Add reset function to clear reviews before each test
    // resetReviewsForTesting()
  })

  // ============================================
  // TEST 1: Add review to product
  // ============================================
  it('should add a review to a product', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'
    const rating = 5
    const comment = 'Excellent product, very satisfied!'

    // 📝 Action:
    // const review = addReview(productId, userId, rating, comment)

    // 📝 Assertion:
    // expect(review).toBeDefined()
    // expect(review.id).toBeDefined()  // Should have unique ID
    // expect(review.productId).toBe(1)
    // expect(review.userId).toBe('user-1')
    // expect(review.rating).toBe(5)
    // expect(review.comment).toBe('Excellent product, very satisfied!')
    // expect(review.createdAt).toBeDefined()

    // 💡 Hints:
    // - Generate unique review ID (increment or UUID)
    // - Timestamp should be ISO string or Date
    // - Return review object
  })

  // ============================================
  // TEST 2: Validate rating range (1-5)
  // ============================================
  it('should reject rating below 1', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'
    const invalidRating = 0  // Must be 1-5

    // 📝 Action & Assertion:
    // expect(() => {
    //   addReview(productId, userId, invalidRating, 'comment')
    // }).toThrow('Rating must be between 1 and 5')

    // OR (if not throwing):
    // expect(addReview(productId, userId, invalidRating, 'comment')).toBe(null)
  })

  it('should reject rating above 5', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'
    const invalidRating = 6  // Must be 1-5

    // 📝 Action & Assertion:
    // expect(() => {
    //   addReview(productId, userId, invalidRating, 'comment')
    // }).toThrow('Rating must be between 1 and 5')
  })

  it('should accept rating of exactly 1', () => {
    // 📝 Test edge case (minimum valid rating)
    // expect(addReview(1, 'user-1', 1, 'comment')).toBeDefined()
  })

  it('should accept rating of exactly 5', () => {
    // 📝 Test edge case (maximum valid rating)
    // expect(addReview(1, 'user-1', 5, 'comment')).toBeDefined()
  })

  // ============================================
  // TEST 3: Validate comment length
  // ============================================
  it('should accept comment with <= 500 characters', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'
    const comment = 'a'.repeat(500)  // Exactly 500 chars

    // 📝 Action & Assertion:
    // const review = addReview(productId, userId, 5, comment)
    // expect(review).toBeDefined()
    // expect(review.comment.length).toBe(500)
  })

  it('should reject comment longer than 500 characters', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'
    const comment = 'a'.repeat(501)  // Too long

    // 📝 Action & Assertion:
    // expect(() => {
    //   addReview(productId, userId, 5, comment)
    // }).toThrow('Comment must be 500 characters or less')

    // OR
    // expect(addReview(productId, userId, 5, comment)).toBe(null)
  })

  it('should accept empty comment', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'
    const comment = ''  // Empty is OK

    // 📝 Action & Assertion:
    // const review = addReview(productId, userId, 5, comment)
    // expect(review).toBeDefined()
  })

  // ============================================
  // TEST 4: Get all reviews for product
  // ============================================
  it('should get all reviews for a product', () => {
    // 📝 Setup:
    const productId = 1

    // 📝 Action:
    // addReview(productId, 'user-1', 5, 'Great!')
    // addReview(productId, 'user-2', 4, 'Good product')
    // addReview(productId, 'user-3', 5, 'Perfect!')
    // const reviews = getReviews(productId)

    // 📝 Assertion:
    // expect(Array.isArray(reviews)).toBe(true)
    // expect(reviews.length).toBe(3)
    // expect(reviews[0].productId).toBe(productId)
    // expect(reviews[1].productId).toBe(productId)

    // 💡 Hint:
    // - Return array of review objects
    // - Filter by productId
  })

  it('should return empty array for product with no reviews', () => {
    // 📝 Setup:
    const productId = 999  // No reviews added

    // 📝 Action:
    // const reviews = getReviews(productId)

    // 📝 Assertion:
    // expect(Array.isArray(reviews)).toBe(true)
    // expect(reviews.length).toBe(0)
  })

  // ============================================
  // TEST 5: One review per user per product
  // ============================================
  it('should update existing review if user reviews same product again', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'

    // 📝 Action:
    // const review1 = addReview(productId, userId, 3, 'Not great')
    // const review2 = addReview(productId, userId, 5, 'Actually great!')

    // 📝 Assertion:
    // expect(review1.id).toBe(review2.id)  // Same review ID
    // expect(review2.rating).toBe(5)
    // expect(review2.comment).toBe('Actually great!')
    // const reviews = getReviews(productId)
    // expect(reviews.length).toBe(1)  // Only one review total

    // 💡 Hint:
    // - Check if user already has review for this product
    // - If yes, update it (don't create duplicate)
    // - If no, create new review
  })

  // ============================================
  // TEST 6: Calculate average rating
  // ============================================
  it('should calculate average rating for product', () => {
    // 📝 Setup:
    const productId = 1

    // 📝 Action:
    // addReview(productId, 'user-1', 5, 'comment')
    // addReview(productId, 'user-2', 4, 'comment')
    // addReview(productId, 'user-3', 3, 'comment')
    // const avgRating = getAverageRating(productId)

    // 📝 Assertion:
    // expect(avgRating).toBe(4)  // (5 + 4 + 3) / 3 = 4
    // ✏️ Should round to 1 decimal: 4.0

    // 💡 Hint:
    // - Sum all ratings and divide by count
    // - Round to 1 decimal place
    // - Return 0 if no reviews
  })

  it('should handle average rating with decimal result', () => {
    // 📝 Setup:
    const productId = 1

    // 📝 Action:
    // addReview(productId, 'user-1', 5, 'comment')
    // addReview(productId, 'user-2', 4, 'comment')
    // const avgRating = getAverageRating(productId)

    // 📝 Assertion:
    // expect(avgRating).toBe(4.5)  // (5 + 4) / 2 = 4.5
  })

  it('should return 0 for product with no reviews', () => {
    // 📝 Setup:
    const productId = 999

    // 📝 Action:
    // const avgRating = getAverageRating(productId)

    // 📝 Assertion:
    // expect(avgRating).toBe(0)
  })

  // ============================================
  // TEST 7: Remove review
  // ============================================
  it('should remove a review by ID', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'

    // 📝 Action:
    // const review = addReview(productId, userId, 5, 'Great!')
    // const reviewId = review.id
    // removeReview(reviewId)

    // 📝 Assertion:
    // const reviews = getReviews(productId)
    // expect(reviews.length).toBe(0)
    // expect(reviews.map(r => r.id)).not.toContain(reviewId)
  })

  it('should handle removing non-existent review gracefully', () => {
    // 📝 Setup:
    const fakeReviewId = 99999

    // 📝 Action & Assertion:
    // expect(() => removeReview(fakeReviewId)).not.toThrow()
    // OR
    // expect(removeReview(fakeReviewId)).toBe(false)
  })

  // ============================================
  // TEST 8: Get specific user review
  // ============================================
  it('should get a specific user review for product', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'

    // 📝 Action:
    // addReview(productId, userId, 5, 'Great!')
    // addReview(productId, 'user-2', 4, 'Good!')
    // const userReview = getUserReview(productId, userId)

    // 📝 Assertion:
    // expect(userReview).toBeDefined()
    // expect(userReview.userId).toBe('user-1')
    // expect(userReview.rating).toBe(5)
  })

  it('should return null if user has not reviewed product', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-99'

    // 📝 Action:
    // const userReview = getUserReview(productId, userId)

    // 📝 Assertion:
    // expect(userReview).toBe(null)
  })

  // ============================================
  // TEST 9: Multiple products different reviews
  // ============================================
  it('should keep reviews separate for different products', () => {
    // 📝 Setup:
    const userId = 'user-1'

    // 📝 Action:
    // addReview(1, userId, 5, 'Laptop is great!')
    // addReview(2, userId, 3, 'Mouse is okay')
    // addReview(3, userId, 4, 'Keyboard is good')

    // 📝 Assertion:
    // expect(getReviews(1).length).toBe(1)
    // expect(getReviews(2).length).toBe(1)
    // expect(getReviews(3).length).toBe(1)
    // expect(getUserReview(1, userId).rating).toBe(5)
    // expect(getUserReview(2, userId).rating).toBe(3)
    // expect(getUserReview(3, userId).rating).toBe(4)
  })

  // ============================================
  // TEST 10: HTML sanitization
  // ============================================
  it('should sanitize HTML in comment', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'
    const maliciousComment = '<script>alert("xss")</script>Nice product'

    // 📝 Action:
    // const review = addReview(productId, userId, 5, maliciousComment)

    // 📝 Assertion:
    // expect(review.comment).not.toContain('<script>')
    // expect(review.comment).toContain('&lt;script&gt;')
    // OR just not contain dangerous characters

    // 💡 Hint:
    // - Use sanitizeInput from validators.js
    // - Remove/escape HTML tags
  })

  // ============================================
  // TEST 11: Rating must be integer
  // ============================================
  it('should reject non-integer rating', () => {
    // 📝 Setup:
    const productId = 1
    const userId = 'user-1'

    // 📝 Action & Assertion:
    // expect(() => addReview(productId, userId, 4.5, 'comment')).toThrow()
    // OR
    // expect(addReview(productId, userId, 4.5, 'comment')).toBe(null)
  })

  // ============================================
  // TEST 12: Pagination for many reviews
  // ============================================
  it('should handle product with many reviews', () => {
    // 📝 Setup:
    const productId = 1

    // 📝 Action:
    // for (let i = 1; i <= 100; i++) {
    //   addReview(productId, `user-${i}`, Math.floor(Math.random() * 5) + 1, 'comment')
    // }
    // const reviews = getReviews(productId)

    // 📝 Assertion:
    // expect(reviews.length).toBe(100)
    // expect(getAverageRating(productId)).toBeGreaterThanOrEqual(1)
    // expect(getAverageRating(productId)).toBeLessThanOrEqual(5)
  })
})

// ============================================
// 📚 Implementation Guide
// ============================================
//
// Data Structure:
// let reviews = []  // Array of review objects
//
// Review Object:
// {
//   id: 1,                  // unique ID
//   productId: 1,           // which product
//   userId: 'user-1',       // who reviewed
//   rating: 5,              // 1-5
//   comment: 'Great!',      // up to 500 chars
//   createdAt: '2024-01-01T10:00:00Z'  // timestamp
// }
//
// Key Implementation Points:
// 1. Validation: Check rating (1-5), comment length
// 2. Uniqueness: One review per user per product
// 3. Sanitization: Clean HTML from comments
// 4. Average: Calculate mean, round to 1 decimal
// 5. Separate arrays or objects for fast lookup
