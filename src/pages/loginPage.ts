import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  // Locators for SauceDemo UI
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  public async open(): Promise<void> {
    await this.navigateTo('https://www.saucedemo.com');
  }

  public async login(username: string, password?: string): Promise<void> {
    if (username) {
      await this.fillInput(this.usernameInput, username, 'Username Input');
    }
    if (password !== undefined && password !== '') {
      await this.fillInput(this.passwordInput, password, 'Password Input');
    }
    await this.clickElement(this.submitButton, 'Login Button');
  }

  public async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  public async isErrorVisible(): Promise<boolean> {
    return await this.isElementVisible(this.errorMessage, 5000);
  }
}
