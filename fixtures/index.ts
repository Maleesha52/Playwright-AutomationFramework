import { test as base, Page } from '@playwright/test';
import { LoginPage }     from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { HeaderComponent } from '@components/HeaderComponent';

// Define the shape of all custom fixtures
export type AppFixtures = {
  loginPage:       LoginPage;
  dashboardPage:   DashboardPage;
  headerComponent: HeaderComponent;
  authenticatedPage: Page;   // page that is already logged in as standard user
  adminPage:         Page;   // page that is already logged in as admin
};

// Extend the base Playwright test with all page objects as fixtures
export const test = base.extend<AppFixtures>({

  // ── Page Object Fixtures ───────────────────────────────────────────────────

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  headerComponent: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  // ── Pre-authenticated Fixtures ────────────────────────────────────────────

  // Use this fixture in any test that needs to start already logged in
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(
      process.env.USER_EMAIL  || '',
      process.env.USER_PASSWORD || '',
    );
    await page.waitForURL('**/dashboard');
    await use(page);
  },

  // Use this fixture in tests that need admin access
  adminPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(
      process.env.ADMIN_EMAIL    || '',
      process.env.ADMIN_PASSWORD || '',
    );
    await page.waitForURL('**/admin/dashboard');
    await use(page);
  },
});

// Re-export expect so tests only import from fixtures/index
export { expect } from '@playwright/test';
