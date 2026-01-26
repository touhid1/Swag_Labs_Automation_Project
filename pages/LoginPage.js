
// pages/LoginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = '#user-name';
    this.password = '#password';
    this.loginBtn = '#login-button';
  }

  async open() {
    await this.page.goto('https://www.saucedemo.com'); // full URL
  }

  async login(username, password) {
    await this.page.fill(this.username, username);
    await this.page.fill(this.password, password);
    await this.page.click(this.loginBtn);
  }

  async getErrorMessage() {
    return this.page.locator('[data-test="error"]'); // example
  }
}

module.exports = LoginPage;
