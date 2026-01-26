const { expect } = require('@playwright/test');

class ProductsPage {
  constructor(page) {
    this.page = page;
    this.productItems = '.inventory_item';       
    this.addToCartButtons = 'button:has-text("Add to cart")';
  }

  async isLoaded() {
    const items = this.page.locator(this.productItems);
    const count = await items.count();
    for (let i = 0; i < count; i++) {
      await expect(items.nth(i)).toBeVisible();
    }
  }

  async addProductByIndex(index = 0) {
    await this.page.locator(this.addToCartButtons).nth(index).click();
  }

  async getCartCount() {
    return await this.page.locator('.shopping_cart_badge').innerText();
  }
}

module.exports = ProductsPage;