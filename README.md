# Playwright Automation Testing – SauceDemo 



This project contains an end-to-end automation test suite for **https://www.saucedemo.com/** using **Playwright**.  
The goal is to automate core user journeys and verify multiple functional, negative, and UI-related scenarios as part of a QA assignment.

---

## 🚀 Tech Stack
- **Playwright**
- **JavaScript**
- **Chromium / Firefox / WebKit**

---

## 📂 Project Structure

tests/
│
├── 01_pageLoad.spec.ts
├── 02_login_all_users.spec.ts
├── 03_add_all_products.spec.ts
├── 04_cart_verification.spec.ts
├── 05_sort_and_nth_product.spec.ts
├── 06_item_details_verification.spec.ts
├── 07_checkout_flow.spec.ts
├── 08_logout.spec.ts
├── 09_responsive.spec.ts


Each requirement is handled in a **separate test file** for better readability and maintainability.

---

## ✅ Covered Test Scenarios

### 1. Site Navigation
- Open SauceDemo website
- Measure page load time

### 2. Login
- Login with valid credentials
- Login with all available usernames
- Handle username modifications dynamically

### 3. Add to Cart
- Add **all products** using a loop
- Verify each product is successfully added
- Capture and log failed items (if any)

### 4. Cart Verification
- Open cart
- Verify cart item count
- Log message if cart is empty

### 5. Checkout Flow
- Proceed to checkout
- Fill user information
- Verify items on overview page
- Finish order successfully

### 6. Product Validations
- Fetch product name by index (e.g., 4th product)
- Verify item details page
- Sort products by price using filter

### 7. Logout
- Logout successfully after order completion

### 8. Negative Scenario
- Verify error message when login fails

### 9. Responsive Testing
- Verify application behavior on different screen sizes

---

## ⏱ Page Load Time
- Page load time is captured using browser performance timing
- Logged directly in the console

---

## 🧪 How to Run Tests

### 1. Install dependencies
```bash
npm install
### 2. Run all tests
```bash
npx playwright test
### 3. Run tests in UI mode
```bash
npx playwright test --ui
### 4. View HTML Report
```bash
npx playwright show-report



👤 Author

Md Touhedul Islam
Software Quality Assurance (Manual & Automation)