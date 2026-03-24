const { test: base } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const testData = require('../testdata/users.json');

// Extending base test with custom fixture
const test = base.extend({
  
  loggedInPage: async ({ page }, use) => {
    // Setup — runs BEFORE test
    const loginPage = new LoginPage(page);
    await loginPage.login(
      testData.validUser.username,
      testData.validUser.password
    );

    // Hand control to the test
    await use(page);

    // Teardown — runs AFTER test (optional cleanup)
    console.log('Test completed');
  }

});

module.exports = { test };
//export default { test };