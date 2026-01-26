class CartPage {
  constructor(page) {
    this.page = page;
    this.cartIcon = '.shopping_cart_link';
    this.cartItem = '.cart_item';
    this.checkoutBtn = '#checkout';
  }

  async open() {
    await this.page.click(this.cartIcon);
  }

  async hasItem() {
    await this.page.waitForSelector(this.cartItem);
  }

  async checkout() {
    await this.page.click(this.checkoutBtn);
  }
}

module.exports = { CartPage };
