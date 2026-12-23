# Shop Page Test Plan

## Application Overview

Shop page (/shop) of Anime Alley. Each scenario starts as a logged-out guest in a fresh browser session with the default seeded products.

## Test Scenarios

### 1. Shop

**Seed:** `tests/seed.spec.js`

#### 1.1. Search and open a product

**File:** `tests/shop/search-and-open-product.spec.js`

**Steps:**
  1. Type "Pokemon" in the "Search products..." box.
    - expect: The search button is enabled.
  2. Click the search button.
    - expect: Only "Pokemon Comic" is listed.
  3. Click the "Pokemon Comic" product.
    - expect: The product title is "Pokemon Comic".
    - expect: The unit price is "$10".

#### 1.2. Filter by genre and reset

**File:** `tests/shop/filter-by-genre-and-reset.spec.js`

**Steps:**
  1. Check the "Adventure" filter.
    - expect: "Adventure" is checked and "All" is unchecked.
  2. Click "Apply Filters".
    - expect: Only "Pokemon Comic" is listed.
  3. Click "Reset Filters".
    - expect: "All" is checked.
    - expect: Dragon Ball, Naruto and Pokemon comics are listed.

#### 1.3. Guest cannot add a product to the cart

**File:** `tests/shop/guest-cannot-add-to-cart.spec.js`

**Steps:**
  1. Click the "Pokemon Comic" product.
    - expect: The product page shows quantity 0.
  2. Click the "V1" volume.
    - expect: Quantity is 1 and total price is "10 $".
  3. Click "Add to Cart".
    - expect: The message "Please login to add items to cart" appears.
