import { test, expect } from '../../src/fixtures/customFixtures';

test.describe('UI Dashboard Suite', () => {
  test('TC_DASH_01: Verify Dashboard Inventory items loaded successfully after login', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await dashboardPage.verifyDashboardLoaded();
    const title = await dashboardPage.getHeaderTitle();
    expect(title).toBe('Products');
    const isVisible = await dashboardPage.isInventoryVisible();
    expect(isVisible).toBeTruthy();
  });
});
