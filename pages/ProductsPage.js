class ProductsPage {
  constructor(page) {
    this.page = page;
  }

  async addBackpackToCart() {
    await this.page
      .locator('#add-to-cart-sauce-labs-backpack')
      .click();
  }

  async getCartCount() {
    return await this.page
      .locator('.shopping_cart_badge')
      .textContent();
  }

  async clickCartIcon() {
    await this.page
      .locator('.shopping_cart_link')
      .click();
  }
}

//export default { ProductsPage };
module.exports = { ProductsPage };
