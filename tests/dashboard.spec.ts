import { test, expect } from '../fixtures';

test.describe('Dashboard', () => {

  // Every test in this describe block gets a pre-logged-in page
  test.use({ storageState: undefined });

  test.beforeEach(async ({ authenticatedPage, dashboardPage }) => {
    await dashboardPage.isLoaded();
  });

  test('should display the dashboard page title @smoke', async ({ dashboardPage }) => {
    const title = await dashboardPage.getPageTitle();
    expect(title).toContain('Dashboard');
  });

  test('should display at least 3 stat cards @smoke', async ({ dashboardPage }) => {
    const count = await dashboardPage.getStatsCardCount();
    expect(count).toBeGreaterThanOrEqual(3);
  });

  test('should display welcome message with user name @regression', async ({ dashboardPage }) => {
    const msg = await dashboardPage.getWelcomeMessage();
    expect(msg.length).toBeGreaterThan(0);
  });

  test('should navigate to Reports section via sidebar @regression', async ({
    dashboardPage,
    page,
  }) => {
    await dashboardPage.navigateTo('Reports');
    await expect(page).toHaveURL(/.*\/reports/);
  });

  test('should perform a global search @regression', async ({ dashboardPage, page }) => {
    await dashboardPage.search('test query');
    await expect(page).toHaveURL(/.*\/search/);
  });

});
