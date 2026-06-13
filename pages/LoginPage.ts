import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Locators
  readonly emailInput:         Locator;
  readonly passwordInput:      Locator;
  readonly loginButton:        Locator;
  readonly errorMessage:       Locator;
  readonly emailError:         Locator;
  readonly passwordError:      Locator;
  readonly forgotPasswordLink: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly showPasswordToggle: Locator;
  readonly pageHeading:        Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput         = page.getByTestId('email');
    this.passwordInput      = page.getByTestId('password');
    this.loginButton        = page.getByTestId('login-btn');
    this.errorMessage       = page.getByTestId('error-message');
    this.emailError         = page.getByTestId('email-error');
    this.passwordError      = page.getByTestId('password-error');
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot password/i });
    this.rememberMeCheckbox = page.getByLabel(/remember me/i);
    this.showPasswordToggle = page.getByTestId('show-password-toggle');
    this.pageHeading        = page.getByRole('heading', { name: /sign in/i });
  }

  // ── Page load check ────────────────────────────────────────────────────────

  async isLoaded(): Promise<void> {
    await this.waitForVisible(this.pageHeading);
    await this.assertVisible(this.emailInput);
    await this.assertVisible(this.passwordInput);
    await this.assertVisible(this.loginButton);
  }

  // ── Actions ────────────────────────────────────────────────────────────────

  async open(): Promise<void> {
    await this.navigate('/login');
    await this.isLoaded();
  }

  async enterEmail(email: string): Promise<void> {
    await this.fill(this.emailInput, email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.fill(this.passwordInput, password);
  }

  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async loginAsUser(): Promise<void> {
    await this.login(
      process.env.USER_EMAIL    || '',
      process.env.USER_PASSWORD || '',
    );
  }

  async loginAsAdmin(): Promise<void> {
    await this.login(
      process.env.ADMIN_EMAIL    || '',
      process.env.ADMIN_PASSWORD || '',
    );
  }

  async clickForgotPassword(): Promise<void> {
    await this.click(this.forgotPasswordLink);
  }

  async togglePasswordVisibility(): Promise<void> {
    await this.click(this.showPasswordToggle);
  }

  async checkRememberMe(): Promise<void> {
    await this.check(this.rememberMeCheckbox);
  }

  // ── Getters ────────────────────────────────────────────────────────────────

  async getErrorMessage(): Promise<string> {
    await this.waitForVisible(this.errorMessage);
    return this.getText(this.errorMessage);
  }

  async getEmailError(): Promise<string> {
    await this.waitForVisible(this.emailError);
    return this.getText(this.emailError);
  }

  async getPasswordError(): Promise<string> {
    await this.waitForVisible(this.passwordError);
    return this.getText(this.passwordError);
  }

  async isLoginButtonEnabled(): Promise<boolean> {
    return this.isEnabled(this.loginButton);
  }

  async getPasswordInputType(): Promise<string | null> {
    return this.getAttribute(this.passwordInput, 'type');
  }
}
