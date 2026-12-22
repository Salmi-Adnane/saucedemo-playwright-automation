
class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Customer Information
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');

    // Buttons
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.finishButton = page.locator('[data-test="finish"]');

    // Messages and Summary
    this.errorMessage = page.locator('[data-test="error"]');
    this.pageTitle = page.locator('.title');
    this.completeHeader = page.locator('.complete-header');
    this.itemTotal = page.locator('.summary_subtotal_label');
  }

  // Fill Customer Information
  async fillCustomerInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.firstNameInput.press('Tab');

    await this.lastNameInput.fill(lastName);
    await this.lastNameInput.press('Tab');

    await this.postalCodeInput.fill(postalCode);
    await this.postalCodeInput.press('Tab');
  }

  // Continue to Overview
  async continueToOverview() {
    await this.continueButton.waitFor({ state: 'visible' });
    await this.continueButton.click();
  }

  // Cancel Checkout
  async cancelCheckout() {
    await this.cancelButton.waitFor({ state: 'visible' });
    await this.cancelButton.click();
  }

  // Finish Order
  async finishOrder() {
    await this.finishButton.waitFor({ state: 'visible' });
    await this.finishButton.click();
    await this.completeHeader.waitFor({ state: 'visible' });
  }

  // Get Error Message
  async getErrorMessage() {
    await this.errorMessage.waitFor({ state: 'visible' });
    return (await this.errorMessage.textContent())?.trim();
  }

  // Get Item Total
  async getItemTotal() {
    await this.itemTotal.waitFor({ state: 'visible' });
    return (await this.itemTotal.textContent())?.trim();
  }

  // Get Completion Message
  async getCompletionMessage() {
    await this.completeHeader.waitFor({ state: 'visible' });
    return (await this.completeHeader.textContent())?.trim();
  }
}

module.exports = CheckoutPage;
