import { test, expect } from '../../src/fixtures/customFixtures';
import { DataProvider } from '../../src/utils/dataProvider';

interface UserTestData {
  testCaseId: string;
  description: string;
  username: string;
  password?: string;
  expectedStatus: string;
  errorMessage?: string;
}

const testData = DataProvider.readJson<{ validUsers: UserTestData[]; invalidUsers: UserTestData[] }>('testData.json');

test.describe('UI Authentication Suite - Data Driven', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  // Data-Driven Valid Users
  for (const user of testData.validUsers) {
    test(`${user.testCaseId}: ${user.description}`, async ({ loginPage, dashboardPage }) => {
      await loginPage.login(user.username, user.password);
      await dashboardPage.verifyDashboardLoaded();
    });
  }

  // Data-Driven Invalid Users
  for (const user of testData.invalidUsers) {
    test(`${user.testCaseId}: ${user.description}`, async ({ loginPage }) => {
      await loginPage.login(user.username, user.password);
      const isError = await loginPage.isErrorVisible();
      expect(isError).toBeTruthy();
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toContain(user.errorMessage);
    });
  }
});
