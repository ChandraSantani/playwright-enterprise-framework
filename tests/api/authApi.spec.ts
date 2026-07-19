import { test, expect } from '../../src/fixtures/customFixtures';
import { DataProvider } from '../../src/utils/dataProvider';

interface UserTestData {
  username: string;
  email: string;
  password?: string;
  expectedStatus: string;
}

const testData = DataProvider.readJson<{ validUsers: UserTestData[]; invalidUsers: UserTestData[] }>('testData.json');

test.describe('REST API Authentication Suite - Data Driven', () => {
  // Test valid auth post API using JSON test data
  for (const user of testData.validUsers) {
    test(`API Login/Auth Success for user: ${user.username}`, async ({ authApi }) => {
      const response = await authApi.loginUser({
        username: user.username,
        email: user.email,
        password: user.password,
      });

      await authApi.verifyStatusCode(response, 201);
      const responseBody = await response.json();
      expect(responseBody.id).toBeTruthy();
    });
  }

  // Test register API using JSON test data
  for (const user of testData.validUsers) {
    test(`API Register User: ${user.username}`, async ({ authApi }) => {
      const response = await authApi.registerUser({
        username: user.username,
        email: user.email,
      });

      await authApi.verifyStatusCode(response, 201);
      const responseBody = await response.json();
      expect(responseBody.email).toBe(user.email);
    });
  }
});
