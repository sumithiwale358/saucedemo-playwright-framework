const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const users = require('../testdata/users.json');

test.describe('Login Tests', () => {

  test('Valid user should login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });

  test('Invalid user should see error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test('Locked user should see error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      users.lockedUser.username,
      users.lockedUser.password
    );
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

});