const { expect } = require('@playwright/test');
const { test } = require('../fixtures/customFixtures');
const { ProductsPage } = require('../pages/ProductsPage');

test.describe('Products Tests', () => {

  test('Add backpack to cart', async ({ loggedInPage }) => {
    const productsPage = new ProductsPage(loggedInPage);
    await productsPage.addBackpackToCart();
    const cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe('1');
  });

  test('Cart icon navigates to cart page', async ({ loggedInPage }) => {
    const productsPage = new ProductsPage(loggedInPage);
    await productsPage.addBackpackToCart();
    await productsPage.clickCartIcon();
    await expect(loggedInPage).toHaveURL(
      'https://www.saucedemo.com/cart.html'
    );
  });

});