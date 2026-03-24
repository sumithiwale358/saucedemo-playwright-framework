class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('/');
  }

  async enterUsername(username) {
    await this.page.locator('#user-name').fill(username);
  }

  async enterPassword(password) {
    await this.page.locator('#password').fill(password);
  }

  async clickLoginButton() {
    await this.page.locator('#login-button').click();
  }

  async login(username, password) {
    await this.navigate();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }
}

module.exports = { LoginPage };
