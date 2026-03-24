const { expect } = require('@playwright/test');
const { test } = require('../fixtures/customFixtures');
const { ProductsPage } = require('../pages/ProductsPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const testData = require('../testdata/users.json');

test.describe('Checkout Tests', () => {

  test('Complete end to end purchase', async ({ loggedInPage }) => {
    // Step 1 — Add item to cart
    const productsPage = new ProductsPage(loggedInPage);
    await productsPage.addBackpackToCart();
    await productsPage.clickCartIcon();

    // Step 2 — Proceed to checkout
    await loggedInPage
      .getByRole('button', { name: 'Checkout' })
      .click();

    // Step 3 — Complete checkout form
    const checkoutPage = new CheckoutPage(loggedInPage);
    await checkoutPage.completeCheckout(
      testData.checkoutData.firstName,
      testData.checkoutData.lastName,
      testData.checkoutData.zipCode
    );

    // Step 4 — Verify order complete
    await expect(
      loggedInPage.getByText('Thank you for your order!')
    ).toBeVisible();
  });

});