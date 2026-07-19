import { test, expect } from '../../src/fixtures/customFixtures';
import { Logger } from '../../src/utils/logger';

test.describe('Hybrid UI + API Integration Suite', () => {
  test('Hybrid Test: Perform API Authentication state prep and navigate to UI with session context', async ({
    authApi,
    page,
    loginPage,
    dashboardPage,
  }) => {
    Logger.info('Step 1: Perform fast API payload validation');
    const apiResponse = await authApi.loginUser({
      username: 'standard_user',
      email: 'standard_user@saucedemo.com',
    });
    await authApi.verifyStatusCode(apiResponse, 201);
    const body = await apiResponse.json();
    expect(body.id).toBeTruthy();

    Logger.info('Step 2: Inject session cookie / local storage to pre-configure browser context');
    await page.goto('https://www.saucedemo.com');
    await page.evaluate(() => {
      sessionStorage.setItem('session-username', 'standard_user');
    });

    Logger.info('Step 3: Access UI page directly and verify interaction');
    await loginPage.login('standard_user', 'secret_sauce');
    await dashboardPage.verifyDashboardLoaded();
  });
});
