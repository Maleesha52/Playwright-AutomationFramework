import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly welcomeMessage:   Locator;
  readonly pageTitle:        Locator;
  readonly sideNavigation:   Locator;
  readonly userMenuButton:   Locator;
  readonly logoutOption:     Locator;
  readonly notificationBell: Locator;
  readonly searchInput:      Locator;
  readonly statsCards:       Locator;

  constructor(page: Page) {
    super(page);
    this.welcomeMessage   = page.getByTestId('welcome-message');
    this.pageTitle        = page.getByTestId('page-title');
    this.sideNavigation   = page.getByRole('navigation', { name: 'sidebar' });
    this.userMenuButton   = page.getByTestId('user-menu-btn');
    this.logoutOption     = page.getByTestId('logout-option');
    this.notificationBell = page.getByTestId('notification-bell');
    this.searchInput      = page.getByTestId('global-search');
    this.statsCards       = page.locator('[data-testid^="stat-card-"]');
  }

  async isLoaded(): Promise<void> {
    await this.waitForUrl('**/dashboard');
    await this.waitForVisible(this.welcomeMessage);
    await this.assertVisible(this.sideNavigation);
  }

  async logout(): Promise<void> {
    await this.click(this.userMenuButton);
    await this.waitForVisible(this.logoutOption);
    await this.click(this.logoutOption);
    await this.waitForUrl('**/login');
  }

  async navigateTo(menuItem: string): Promise<void> {
    await this.click(this.sideNavigation.getByText(menuItem, { exact: false }));
    await this.waitForNetworkIdle();
  }

  async search(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.pressKey('Enter');
  }

  async getWelcomeMessage(): Promise<string> {
    return this.getText(this.welcomeMessage);
  }

  async getPageTitle(): Promise<string> {
    return this.getText(this.pageTitle);
  }

  async getStatsCardCount(): Promise<number> {
    return this.getCount(this.statsCards);
  }
}
