# Test Files Index

Quick navigation guide to all created test files and documentation.

## Test Files

### Exercise Labs (3 files)

#### 1. Exercise 1: Unit Tests
- **File**: `tests/exercises/exercise-01.test.js`
- **Size**: 303 lines
- **Tests**: 34 scenarios
- **Topics**: Email, Password, Name, Quantity, Product ID, Calculate Total, Format Currency, Sanitize Input
- **Format**: Example + TODO tests
- **Time**: 3 hours

#### 2. Exercise 2: Integration Tests
- **File**: `tests/exercises/exercise-02.test.js`
- **Size**: 328 lines
- **Tests**: 27 scenarios
- **Topics**: Products API, Cart API, Orders API, Auth API, Pagination, Error Handling
- **Format**: API endpoint tests with server
- **Time**: 3 hours
- **Port**: 3470

#### 3. Exercise 3: E2E Planning
- **File**: `tests/exercises/exercise-03.test.js`
- **Size**: 458 lines
- **Tests**: 25 workflow descriptions
- **Topics**: Auth, Search, Shopping, Checkout, Journeys, Accessibility
- **Format**: Test planning (pseudo-code)
- **Time**: 2 hours
- **Selectors**: 40+ page selectors provided

### TDD Labs (4 files)

#### 4. TDD 1: Wishlist Feature
- **File**: `tests/tdd/tdd-01-wishlist.test.js`
- **Size**: 320 lines
- **Tests**: 10 test cases
- **Functions to Implement**: addToWishlist, getWishlist, removeFromWishlist, isInWishlist, clearWishlist
- **Time**: 3-4 hours
- **Difficulty**: Easy

#### 5. TDD 2: Product Reviews
- **File**: `tests/tdd/tdd-02-review.test.js`
- **Size**: 436 lines
- **Tests**: 12+ test cases
- **Functions to Implement**: addReview, getReviews, getAverageRating, removeReview, getUserReview
- **Business Rules**: Rating 1-5, Comment max 500 chars, One review per user per product
- **Time**: 4 hours
- **Difficulty**: Medium

#### 6. TDD 3: Discount Engine
- **File**: `tests/tdd/tdd-03-discount.test.js`
- **Size**: 518 lines
- **Tests**: 15+ test cases
- **Function**: applyDiscount(cart, rules)
- **Discount Types**: Percentage, Fixed, BOGO, Minimum Purchase
- **Time**: 5 hours
- **Difficulty**: Hard

#### 7. TDD 4: Inventory Management
- **File**: `tests/tdd/tdd-04-inventory.test.js`
- **Size**: 567 lines
- **Tests**: 20+ test cases
- **Functions**: checkStock, reserveStock, releaseStock, decreaseStock, increaseStock, getStockInfo
- **Key Constraint**: total = available + reserved + sold
- **Time**: 5-6 hours
- **Difficulty**: Hard

## Documentation Files

### Main Guides

#### QUICK_START.md
- **Size**: 4 KB
- **Purpose**: Fast reference guide
- **Contents**: Commands, Overview, Checklist, Learning Path
- **Best For**: Getting started quickly

#### TESTING_LABS_GUIDE.md
- **Size**: 16 KB (2,500+ lines)
- **Purpose**: Complete lab overview
- **Contents**: All test scenarios, Usage guide, Resources
- **Best For**: Comprehensive reference

#### INSTRUCTOR_GUIDE.md
- **Size**: 14 KB (1,500+ lines)
- **Purpose**: Teaching strategies
- **Contents**: Time allocations, Grading rubric, Activities
- **Best For**: Instructors planning lessons

#### CREATED_TEST_SUMMARY.md
- **Size**: 14 KB
- **Purpose**: Detailed creation report
- **Contents**: File breakdown, Statistics, Quality checklist
- **Best For**: Understanding what was created

## Statistics

```
Total Test Scenarios:     144+
Total Test Code Lines:    2,930
Total Documentation:      1,400+
Total Files:              10

Distribution:
- Unit Tests:        34 (Exercise 1)
- Integration Tests: 27 (Exercise 2)
- E2E Tests:         25 (Exercise 3)
- TDD Tests:         58+ (TDD 1-4)

Time to Complete:
- Exercises: 8 hours
- TDD:       15+ hours
- Total:     23+ hours
```

## How to Use This Index

### For Students
1. Start with QUICK_START.md
2. Run Exercise 1: `npm test tests/exercises/exercise-01.test.js`
3. Progress through exercises and TDD labs
4. Reference TESTING_LABS_GUIDE.md as needed

### For Instructors
1. Read INSTRUCTOR_GUIDE.md first
2. Review TESTING_LABS_GUIDE.md for details
3. Plan lessons using time allocations
4. Use grading rubrics from INSTRUCTOR_GUIDE.md

### For Project Setup
1. All tests use Vitest + ESM
2. Run tests with: `npm test`
3. Tests run on port 3470 (Exercise 2)
4. All files include Thai + English comments

## Navigation

### By Learning Level
- **Beginner**: Exercise 1 (Unit Tests)
- **Intermediate**: Exercise 2 (Integration Tests)
- **Intermediate**: TDD 1 (Wishlist)
- **Advanced**: TDD 2-4 (Reviews, Discounts, Inventory)
- **Expert**: E2E Planning (Exercise 3)

### By Testing Type
- **Unit Tests**: Exercise 1
- **Integration Tests**: Exercise 2
- **E2E Tests**: Exercise 3
- **TDD Tests**: TDD 1-4

### By Feature
- **Wishlist**: TDD 1
- **Reviews**: TDD 2
- **Discounts**: TDD 3
- **Inventory**: TDD 4
- **Validators**: Exercise 1
- **API**: Exercise 2
- **E2E**: Exercise 3

## File Structure

```
fullstack-test-workshop/
├── tests/
│   ├── exercises/
│   │   ├── exercise-01.test.js    (Unit)
│   │   ├── exercise-02.test.js    (Integration)
│   │   └── exercise-03.test.js    (E2E)
│   └── tdd/
│       ├── tdd-01-wishlist.test.js
│       ├── tdd-02-review.test.js
│       ├── tdd-03-discount.test.js
│       └── tdd-04-inventory.test.js
├── server/
│   ├── data/store.js              (Implement functions here)
│   ├── utils/validators.js
│   ├── utils/helpers.js
│   └── index.js
├── QUICK_START.md
├── TESTING_LABS_GUIDE.md
├── INSTRUCTOR_GUIDE.md
├── CREATED_TEST_SUMMARY.md
└── TEST_FILES_INDEX.md            (This file)
```

## Running Tests

```bash
# All tests
npm test

# Exercise labs only
npm test tests/exercises/

# TDD labs only
npm test tests/tdd/

# Specific lab
npm test tests/exercises/exercise-01.test.js
npm test tests/tdd/tdd-01-wishlist.test.js

# Watch mode
npm test -- --watch

# With coverage
npm test -- --coverage
```

## Key Files to Edit

### For Exercise Labs
- Edit tests in: `tests/exercises/exercise-0X.test.js`
- Tests should pass after completing TODOs

### For TDD Labs
- Read tests in: `tests/tdd/tdd-0X-*.test.js`
- Implement functions in: `server/data/store.js`
- Tests initially fail, turn green as you implement

## Success Criteria

### Exercise Labs
- All tests written and passing
- Follows example patterns
- Comprehensive coverage

### TDD Labs
- All tests passing (green)
- Functions properly implemented
- Business rules followed
- Edge cases handled

## Getting Help

### If tests don't run
- Check INSTRUCTOR_GUIDE.md → Troubleshooting
- Ensure Node 18+: `node --version`
- Install deps: `npm install`

### If unclear what to test
- Read examples in test file (marked with ✅)
- Check hints in comments (marked with 💡)
- Reference TESTING_LABS_GUIDE.md

### For teaching tips
- See INSTRUCTOR_GUIDE.md
- Review common mistakes section
- Check discussion questions

## Created By
Claude Code - Testing Labs Generator
Date: February 2025

## Status
✅ Complete and Ready to Use
