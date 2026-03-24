class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  async enterFirstName(firstName) {
    await this.page
      .getByPlaceholder('First Name')
      .fill(firstName);
  }

  async enterLastName(lastName) {
    await this.page
      .getByPlaceholder('Last Name')
      .fill(lastName);
  }

  async enterZipCode(zipCode) {
    await this.page
      .getByPlaceholder('Zip/Postal Code')
      .fill(zipCode);
  }

  async clickContinue() {
    await this.page
      .getByRole('button', { name: 'Continue' })
      .click();
  }

  async clickFinish() {
    await this.page
      .getByRole('button', { name: 'Finish' })
      .click();
  }

  async completeCheckout(firstName, lastName, zipCode) {
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterZipCode(zipCode);
    await this.clickContinue();
    await this.clickFinish();
  }
}

//export default { CheckoutPage };
module.exports = { CheckoutPage };