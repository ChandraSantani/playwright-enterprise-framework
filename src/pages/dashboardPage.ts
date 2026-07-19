import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class DashboardPage extends BasePage {
  // Locators for SauceDemo Inventory / Dashboard Page
  private readonly headerTitle: Locator;
  private readonly inventoryContainer: Locator;
  private readonly menuButton: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.headerTitle = page.locator('.title');
    this.inventoryContainer = page.locator('.inventory_list');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  public async getHeaderTitle(): Promise<string> {
    return await this.getText(this.headerTitle);
  }

  public async isInventoryVisible(): Promise<boolean> {
    return await this.isElementVisible(this.inventoryContainer);
  }

  public async logout(): Promise<void> {
    await this.clickElement(this.menuButton, 'Burger Menu Button');
    await this.clickElement(this.logoutLink, 'Sidebar Logout Link');
  }

  public async verifyDashboardLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.headerTitle).toHaveText('Products');
  }
}
