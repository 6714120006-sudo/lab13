# Fullstack Test Workshop - Documentation

This directory contains HTML documentation for the Fullstack Test Workshop.

## Files Created

### Main Pages
- **index.html** - Home page with overview and lab navigation (167 lines)
- **lab-01-setup.html** - Project setup and structure (305 lines)
- **lab-02-unit.html** - Unit testing with Vitest (379 lines)
- **lab-03-component.html** - Vue component testing (381 lines)
- **lab-04-integration.html** - API integration testing (545 lines)
- **lab-05-e2e.html** - End-to-end testing with Playwright (49 lines)
- **lab-06-strategies.html** - Testing strategies and patterns (58 lines)
- **lab-07-performance.html** - Performance testing (53 lines)
- **lab-08-exercises.html** - Practical exercises (54 lines)
- **lab-09-tdd.html** - Test-Driven Development (65 lines)
- **lab-10-docker.html** - Docker and CI/CD (65 lines)

### Assets
- **assets/styles.css** - Responsive design with dark mode (525 lines)
- **assets/app.js** - Theme toggle and sidebar functionality (62 lines)

## Features

### CSS Features
- Dark mode support (automatically toggles with localStorage persistence)
- Responsive design (works on desktop and mobile)
- Sidebar navigation (collapsible on mobile)
- Code block syntax highlighting with Prism.js
- Info/Warning/Success card components
- Table styling
- Lab card grid layout
- Tech stack badge display

### JavaScript Features
- Theme toggle between light and dark modes
- Sidebar toggle for mobile devices
- Code copy functionality with visual feedback
- Active sidebar link highlighting based on current page
- Prism.js syntax highlighting integration

## HTML Structure

Each page follows the CORRECT CSS class structure:
```html
<!DOCTYPE html>
<html lang="th">
<head>...</head>
<body>
  <header class="header">...</header>
  <nav class="sidebar" id="sidebar">...</nav>
  <main class="main-content">
    <!-- Content uses card components: info-card, warning-card, success-card -->
    <!-- Code blocks: code-block with code-block-header -->
    <!-- Lab navigation: labs-grid with lab-card components -->
  </main>
  <script>...</script>
</body>
</html>
```

## Lab Content Summary

### Lab 01: Setup & Overview
- Project structure diagram
- Installation instructions
- API endpoints reference table
- E-Commerce features overview
- File explanations

### Lab 02: Unit Testing
- What is Unit Testing
- validators.js source code
- AAA Pattern explanation
- Test examples for:
  - isValidEmail
  - isValidQuantity
  - calculateTotal
  - formatCurrency
  - generateOrderId
  - calculateDiscount

### Lab 03: Component Testing
- What is Component Testing
- Vue Test Utils setup
- Mount vs Shallow Mount comparison
- Testing App.vue tabs
- Mocking composables with vi.mock()
- User interaction testing
- Reactive state testing

### Lab 04: Integration Testing
- What is Integration Testing
- Server setup for tests
- Testing Products API (GET endpoints)
- Testing Auth API (register, login, /me)
- Testing Cart API (with auth token)
- Testing Orders API (complete flow)
- Status code and error handling tests

### Labs 05-10
- Placeholder content directing to test files
- Quick references to relevant test directories

## Color Scheme

### Light Mode
- Primary: #3b82f6 (Blue)
- Background: #ffffff (White)
- Text: #1f2937 (Dark Gray)
- Border: #e5e7eb (Light Gray)

### Dark Mode
- Background: #1f2937 (Dark Gray)
- Secondary: #111827 (Darker Gray)
- Text: #f3f4f6 (Light Gray)
- Border: #374151 (Medium Gray)

## Typography
- Font: Inter (English), Sarabun (Thai)
- Code: JetBrains Mono
- Responsive text sizing for mobile

## Browser Support
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Responsive design with touch support

## How to Use

1. Open any HTML file in a web browser
2. Use the sidebar to navigate between labs
3. Click the theme toggle (🌙) in top-right to switch modes
4. On mobile, click the hamburger menu (☰) to open/close sidebar
5. Click "Copy" on code blocks to copy to clipboard

## Technical Details

- **Language**: Thai (th) with English code examples
- **CSS**: Custom CSS with CSS variables for theming
- **JavaScript**: Vanilla JS (no frameworks required)
- **Code Highlighting**: Prism.js from CDN
- **Fonts**: Google Fonts (Inter, JetBrains Mono, Sarabun)

Total lines of code: 2,708 lines across all files
