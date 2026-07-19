import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { DashboardPage } from '../pages/dashboardPage';
import { AuthApi } from '../api/endpoints/authApi';
import { UserApi } from '../api/endpoints/userApi';
import { ENV, EnvironmentConfig } from '../../config/env.config';

export type CustomFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  authApi: AuthApi;
  userApi: UserApi;
  envConfig: EnvironmentConfig;
};

export const test = baseTest.extend<CustomFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  authApi: async ({ request }, use) => {
    const authApi = new AuthApi(request, ENV.apiBaseUrl);
    await use(authApi);
  },

  userApi: async ({ request }, use) => {
    const userApi = new UserApi(request, ENV.apiBaseUrl);
    await use(userApi);
  },

  envConfig: async ({ page: _page }, use) => {
    await use(ENV);
  },
});

export { expect } from '@playwright/test';
