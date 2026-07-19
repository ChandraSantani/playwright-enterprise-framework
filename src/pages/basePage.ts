import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

export abstract class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to relative or absolute path
   */
  public async navigateTo(path: string = '/'): Promise<void> {
    Logger.info(`Navigating to URL: ${path}`, this.constructor.name);
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Click element with explicit wait and logging
   */
  public async clickElement(locator: Locator, elementName = 'Element'): Promise<void> {
    Logger.info(`Clicking on ${elementName}`, this.constructor.name);
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.click();
  }

  /**
   * Fill input element with explicit wait and logging
   */
  public async fillInput(locator: Locator, text: string, elementName = 'Input Field'): Promise<void> {
    Logger.info(`Filling ${elementName} with text: "${text}"`, this.constructor.name);
    await locator.waitFor({ state: 'visible', timeout: 10000 });
    await locator.fill(text);
  }

  /**
   * Retrieve text content from element
   */
  public async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible', timeout: 5000 });
    const text = (await locator.textContent()) || '';
    return text.trim();
  }

  /**
   * Check element visibility status
   */
  public async isElementVisible(locator: Locator, timeout = 5000): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Capture screenshot attachment
   */
  public async takeScreenshot(name: string): Promise<Buffer> {
    Logger.info(`Capturing screenshot: ${name}`, this.constructor.name);
    return await this.page.screenshot({ path: `./test-results/screenshots/${name}_${Date.now()}.png` });
  }

  /**
   * Assert page title
   */
  public async assertPageTitle(expectedTitle: string | RegExp): Promise<void> {
    Logger.info(`Asserting page title matching: ${expectedTitle}`, this.constructor.name);
    await expect(this.page).toHaveTitle(expectedTitle);
  }
}
