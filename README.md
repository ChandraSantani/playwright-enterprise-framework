# 🚀 Enterprise Playwright TypeScript Automation Framework (UI & REST API)

[![Playwright Tests](https://github.com/actions/workflows/playwright-tests.yml/badge.svg)](https://github.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue.svg)](https://www.typescriptlang.org/)
[![Playwright](https://img.shields.io/badge/Playwright-1.40+-green.svg)](https://playwright.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

An enterprise-grade, production-ready **Playwright** test automation framework engineered with **TypeScript**, supporting end-to-end **UI** and **REST API** test automation. Designed from the ground up to follow modern IT industry standards, including **Page Object Model (POM)**, **Data-Driven Testing (JSON & CSV Feeds)**, **Custom Fixtures for Dependency Injection**, **Multi-Environment Configuration**, **Structured Logging**, and **GitHub Actions CI/CD Integration**.

---

## 🏛️ Architecture & Design Patterns

```
+-----------------------------------------------------------------------------------+
|                                 TEST SUITE LAYER                                  |
|         UI Specs (POM)  |  API Specs (REST)  |  Hybrid Specs (API + UI)           |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|                        CUSTOM FIXTURES (Dependency Injection)                     |
|            loginPage | dashboardPage | userApi | authApi | envConfig              |
+-----------------------------------------------------------------------------------+
                      /                          \
                     /                            \
                    v                              v
+------------------------------------+   +------------------------------------+
|       UI LAYER (Page Objects)      |   |       API LAYER (Services)         |
|   BasePage (waits, clicks, screenshots)|   |   BaseApiClient (GET, POST, PUT)   |
|   LoginPage | DashboardPage        |   |   AuthApi | UserApi (Models)       |
+------------------------------------+   +------------------------------------+
                   \                              /
                    \                            /
                     v                          v
+-----------------------------------------------------------------------------------+
|                          CORE UTILITIES & DATA DRIVEN LAYER                       |
|   DataProvider (JSON/CSV) | Structured Logger | Environment Config (Dev/QA/Stg)  |
+-----------------------------------------------------------------------------------+
```

### Key Features & Design Patterns:

1. **Page Object Model (POM)**: Encapsulates web element locators and page interactions inside clean, reusable class abstractions derived from a foundational `BasePage`.
2. **REST API Wrapper (`BaseApiClient`)**: Generic API client built on top of Playwright's `APIRequestContext`, offering automatic header management, status code verification, token handling, and request/response logging.
3. **Data-Driven Testing Engine**: Seamless support for parameterizing tests using both **JSON** datasets and **CSV** files (`csv-parse/sync`), enabling high test coverage without code duplication.
4. **Dependency Injection via Extended Fixtures**: Eliminates manual class instantiation inside spec files. Page objects and API services are cleanly injected via Playwright custom fixtures (`src/fixtures/customFixtures.ts`).
5. **Hybrid UI + API Testing**: Accelerates test execution speeds by using REST APIs to set up data states or authenticate user sessions prior to UI navigation.
6. **Multi-Environment Support**: Switch environments dynamically (`dev`, `qa`, `staging`) using runtime environment variables (`ENV=qa npm run test`).
7. **Structured Logging**: Colorized timestamped logger utility for enhanced debugging and detailed CI execution logs.
8. **CI/CD Ready**: Pre-configured GitHub Actions workflow featuring cross-browser matrix execution, artifact retention (HTML reports, video, trace logs), and manual trigger capabilities.

---

## 📁 Directory Structure

```text
playwright-enterprise-framework/
├── .github/
│   └── workflows/
│       └── playwright-tests.yml        # GitHub Actions CI/CD Pipeline
├── config/
│   ├── env.config.ts                   # Environment configurations (Dev, QA, Staging)
│   └── playwright.config.ts            # Enterprise Playwright Runner Configuration
├── src/
│   ├── api/                            # REST API Testing Layer
│   │   ├── clients/
│   │   │   └── baseApiClient.ts        # Base API Client (GET, POST, PUT, DELETE, Headers)
│   │   ├── endpoints/
│   │   │   ├── authApi.ts              # Authentication API endpoints
│   │   │   └── userApi.ts              # User Management API endpoints
│   │   └── models/
│   │       ├── apiRequests.ts          # TypeScript interfaces for API Requests
│   │       └── apiResponses.ts         # TypeScript interfaces for API Responses
│   ├── pages/                          # UI Page Object Model (POM) Layer
│   │   ├── basePage.ts                 # Base Page wrapper with explicit waits & logging
│   │   ├── loginPage.ts                # Login Page Object
│   │   └── dashboardPage.ts            # Dashboard Page Object
│   ├── fixtures/
│   │   └── customFixtures.ts           # Custom Playwright Test Fixtures (Dependency Injection)
│   ├── testdata/                       # Data-Driven Feeds
│   │   ├── testData.json               # JSON Test Dataset
│   │   └── users.csv                   # CSV Test Dataset
│   └── utils/                          # Framework Utilities
│       ├── dataProvider.ts             # JSON & CSV file reader & parser utility
│       └── logger.ts                   # Structured timestamp logger
├── tests/                              # Test Suites
│   ├── ui/
│   │   ├── login.spec.ts               # Data-Driven UI Login Specs
│   │   └── dashboard.spec.ts           # UI Dashboard Specs
│   ├── api/
│   │   ├── authApi.spec.ts             # Data-Driven REST API Auth Specs
│   │   └── userApi.spec.ts             # Data-Driven REST API User Specs (JSON + CSV)
│   └── hybrid/
│       └── uiApiIntegration.spec.ts    # Hybrid API State Setup + UI Assertion Specs
├── .env.example                        # Template for environment variables
├── .eslintrc.json                      # ESLint rule configuration
├── .prettierrc                         # Prettier code formatting setup
├── package.json                        # Dependencies, scripts & package configuration
├── tsconfig.json                       # TypeScript configuration & path aliases
└── README.md                           # Documentation & Architecture Guide
```

---

## 🛠️ Prerequisites & Installation

### Requirements
- **Node.js**: `v16.16.0` or higher (Recommended `v18.x` or `v20.x`)
- **npm**: `v8.x` or higher

### Installation Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-org/playwright-enterprise-framework.git
   cd playwright-enterprise-framework
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npx playwright install --with-deps
   ```

4. **Environment Setup**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

---

## 💻 Running Tests

### 1. Execute All Tests
```bash
npm run test
```

### 2. Execute UI Tests Only
```bash
npm run test:ui
```

### 3. Execute REST API Tests Only
```bash
npm run test:api
```

### 4. Execute Hybrid Tests Only
```bash
npm run test:hybrid
```

### 5. Execute in Headed Browser Mode
```bash
npm run test:headed
```

### 6. Target Specific Environments
```bash
# Run tests against QA Environment
npm run test:qa

# Run tests against DEV Environment
npm run test:dev

# Run tests against STAGING Environment
npm run test:staging
```

### 7. Code Linting & Formatting
```bash
# Run ESLint check
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format code with Prettier
npm run format
```

---

## 📊 Viewing HTML Reports & Traces

Playwright generates an interactive HTML report after each execution.

To open the generated report:
```bash
npm run report
```

To view failed test traces (including network logs, screenshots, and DOM snapshots):
```bash
npx playwright show-trace test-results/path-to-trace.zip
```

---

## 📊 Data-Driven Testing Explained

### 1. JSON Data Feeds
In `src/testdata/testData.json`, define test data arrays:
```json
{
  "validUsers": [
    { "testCaseId": "TC001", "username": "eve.holt@reqres.in", "password": "cityslicka" }
  ]
}
```
In your spec file:
```typescript
const testData = DataProvider.readJson<{ validUsers: UserTestData[] }>('testData.json');

for (const user of testData.validUsers) {
  test(`${user.testCaseId}: Login test`, async ({ loginPage }) => {
    await loginPage.login(user.username, user.password);
  });
}
```

### 2. CSV Data Feeds
In `src/testdata/users.csv`:
```csv
testCaseId,name,job,expectedStatusCode
CSV_TC01,John Doe,Software Tester,201
```
In your spec file:
```typescript
const csvRecords = DataProvider.readCsv<CsvUserData>('users.csv');

for (const record of csvRecords) {
  test(`Create User ${record.name}`, async ({ userApi }) => {
    const res = await userApi.createUser({ name: record.name, job: record.job });
    await userApi.verifyStatusCode(res, parseInt(record.expectedStatusCode));
  });
}
```

---

## ⚙️ CI/CD Integration (GitHub Actions)

The framework includes `.github/workflows/playwright-tests.yml`, providing:
- **Triggers**: On code push to `main`/`master`, Pull Requests, nightly cron schedules, and manual `workflow_dispatch`.
- **Parallel Matrix Execution**: Runs `api-tests`, `chromium-ui`, `firefox-ui`, and `hybrid-tests` across separate parallel containers.
- **Environment Selector**: Allows manual trigger with environment choice (`dev`, `qa`, `staging`).
- **Artifact Retention**: Automatically uploads HTML reports and trace files retained for 30 days.

---

## 🏆 Enterprise Best Practices Followed

- **Strict TypeScript**: Full static typing across Page Objects, API models, and test fixtures.
- **Path Aliases**: Clean imports using `@pages/*`, `@api/*`, `@config/*`, `@fixtures/*`, `@utils/*`, `@testdata/*`.
- **Explicit Wait Mechanics**: No hardcoded `page.waitForTimeout()`; relies on Playwright's auto-waiting and explicit state conditions.
- **Fail-Safe Assertions**: Built-in status code & text assertion wrappers with detailed error messages.
- **Clean Code Architecture**: Separation of concerns between UI pages, API endpoints, data loaders, and spec files.

---

## 📜 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
