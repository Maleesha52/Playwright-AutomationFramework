import { Page, Locator, expect } from '@playwright/test';

export class HeaderComponent {
  private readonly page: Page;
  readonly logo:              Locator;
  readonly userAvatar:        Locator;
  readonly userDropdown:      Locator;
  readonly profileLink:       Locator;
  readonly settingsLink:      Locator;
  readonly logoutButton:      Locator;
  readonly notificationBadge: Locator;
  readonly searchBar:         Locator;

  constructor(page: Page) {
    this.page              = page;
    this.logo              = page.getByTestId('header-logo');
    this.userAvatar        = page.getByTestId('user-avatar');
    this.userDropdown      = page.getByTestId('user-dropdown');
    this.profileLink       = page.getByTestId('nav-profile');
    this.settingsLink      = page.getByTestId('nav-settings');
    this.logoutButton      = page.getByTestId('nav-logout');
    this.notificationBadge = page.getByTestId('notification-badge');
    this.searchBar         = page.getByRole('searchbox');
  }

  async openUserMenu(): Promise<void> {
    await this.userAvatar.click();
    await this.userDropdown.waitFor({ state: 'visible' });
  }

  async clickLogo(): Promise<void> {
    await this.logo.click();
  }

  async goToProfile(): Promise<void> {
    await this.openUserMenu();
    await this.profileLink.click();
  }

  async goToSettings(): Promise<void> {
    await this.openUserMenu();
    await this.settingsLink.click();
  }

  async logout(): Promise<void> {
    await this.openUserMenu();
    await this.logoutButton.click();
  }

  async search(query: string): Promise<void> {
    await this.searchBar.fill(query);
    await this.page.keyboard.press('Enter');
  }

  async getNotificationCount(): Promise<number> {
    const text = await this.notificationBadge.textContent();
    return text ? parseInt(text.trim(), 10) : 0;
  }

  async assertVisible(): Promise<void> {
    await expect(this.logo).toBeVisible();
  }
}
