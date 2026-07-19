import { test, expect } from '../../src/fixtures/customFixtures';
import { UserItem, CreateUserResponse, UpdateUserResponse } from '../../src/api/models/apiResponses';
import { DataProvider } from '../../src/utils/dataProvider';

interface CsvUserData {
  testCaseId: string;
  name: string;
  username: string;
  email: string;
  expectedStatusCode: string;
}

const csvUsers = DataProvider.readCsv<CsvUserData>('users.csv');
const jsonUsers = DataProvider.readJson<{ apiUsers: { name: string; username: string; email: string }[] }>('testData.json').apiUsers;

test.describe('REST API User Management Suite - Data Driven (JSON & CSV)', () => {
  test('API GET /users - Fetch user list and validate schema', async ({ userApi }) => {
    const response = await userApi.getUsers();
    await userApi.verifyStatusCode(response, 200);

    const users: UserItem[] = await response.json();
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('id');
    expect(users[0]).toHaveProperty('email');
  });

  test('API GET /users/:id - Fetch single user details', async ({ userApi }) => {
    const response = await userApi.getUserById(1);
    await userApi.verifyStatusCode(response, 200);

    const user: UserItem = await response.json();
    expect(user.id).toBe(1);
    expect(user.email).toBeTruthy();
  });

  // Data-driven tests powered by CSV file
  for (const record of csvUsers) {
    test(`[CSV Data-Driven] ${record.testCaseId}: Create User "${record.name}"`, async ({ userApi }) => {
      const response = await userApi.createUser({
        name: record.name,
        username: record.username,
        email: record.email,
      });

      await userApi.verifyStatusCode(response, parseInt(record.expectedStatusCode, 10));
      const body: CreateUserResponse = await response.json();
      expect(body.name).toBe(record.name);
      expect(body.username).toBe(record.username);
      expect(body.id).toBeTruthy();
    });
  }

  // Data-driven tests powered by JSON file
  for (const user of jsonUsers) {
    test(`[JSON Data-Driven] Update User record for "${user.name}"`, async ({ userApi }) => {
      const response = await userApi.updateUser(1, {
        name: user.name,
        username: user.username,
        email: user.email,
      });

      await userApi.verifyStatusCode(response, 200);
      const body: UpdateUserResponse = await response.json();
      expect(body.name).toBe(user.name);
      expect(body.username).toBe(user.username);
    });
  }

  test('API DELETE /users/:id - Remove user record', async ({ userApi }) => {
    const response = await userApi.deleteUser(1);
    await userApi.verifyStatusCode(response, 200);
  });
});
