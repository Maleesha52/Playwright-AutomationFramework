# Playwright TypeScript Framework

A clean, production-ready Playwright test automation framework using TypeScript and Page Object Model — no BDD, no Cucumber.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Playwright | Browser automation + assertions |
| TypeScript | Type-safe test code |
| Page Object Model | Separation of selectors and logic |
| Custom Fixtures | Dependency-injected page objects |

---

## Project Structure

```
playwright-framework/
├── tests/                  # Test spec files (.spec.ts)
│   ├── login.spec.ts
│   └── dashboard.spec.ts
├── pages/                  # Page Object Model classes
│   ├── BasePage.ts         ← shared helpers all pages inherit
│   ├── LoginPage.ts
│   └── DashboardPage.ts
├── components/             # Reusable UI component helpers
│   ├── HeaderComponent.ts
│   └── TableComponent.ts
├── fixtures/               # Custom Playwright fixtures (page injection)
│   └── index.ts
├── utils/                  # Helpers
│   ├── ApiHelper.ts
│   ├── DateHelper.ts
│   └── GeneralHelper.ts
├── test-data/              # Typed test data and constants
│   ├── users.ts
│   └── testConstants.ts
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Quick Start

```bash
# Install dependencies
npm install
npx playwright install chromium

# Copy and configure environment
cp .env.qa .env
# Edit .env with BASE_URL and credentials

# Run all tests
npm test

# Smoke tests only
npm run test:smoke

# See browser during run
npm run test:headed

# Interactive UI mode
npm run test:ui

# Debug a specific test
npm run test:debug

# View HTML report
npm run report
```

---

## Writing a New Test

### 1. Add a page object (`pages/MyPage.ts`)

```ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /my page/i });
  }

  async isLoaded(): Promise<void> {
    await this.waitForVisible(this.heading);
  }

  async clickSomething(): Promise<void> {
    await this.click(this.heading);
  }
}
```

### 2. Add it to fixtures (`fixtures/index.ts`)

```ts
myPage: async ({ page }, use) => {
  await use(new MyPage(page));
},
```

### 3. Write the test (`tests/my-page.spec.ts`)

```ts
import { test, expect } from '../fixtures';

test.describe('My Page', () => {
  test('should display heading @smoke', async ({ myPage }) => {
    await myPage.isLoaded();
    await myPage.assertVisible(myPage.heading);
  });
});
```

---

## Tag Reference

| Tag | Run command |
|---|---|
| `@smoke` | `npm run test:smoke` |
| `@regression` | `npm run test:regression` |

---

## Environment Variables

| Variable | Description |
|---|---|
| `NODE_ENV` | `qa` or `staging` |
| `BASE_URL` | App URL |
| `USER_EMAIL` / `USER_PASSWORD` | Standard user |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Admin user |
| `HEADLESS` | `true` / `false` |
