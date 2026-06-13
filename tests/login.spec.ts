import { test, expect } from '../fixtures';
import { Users } from '../test-data/users';
import { ErrorMessages } from '../test-data/testConstants';

test.describe('Login Page', () => {

  // Run beforeEach to open the login page fresh for every test
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  // ── Positive Tests ──────────────────────────────────────────────────────────

  test.describe('Successful login', () => {

    test('should login with valid user credentials and land on dashboard @smoke', async ({
      loginPage,
      dashboardPage,
    }) => {
      await loginPage.login(Users.standard.email, Users.standard.password);

      await dashboardPage.isLoaded();
      await dashboardPage.assertUrl(/.*\/dashboard/);

      const welcome = await dashboardPage.getWelcomeMessage();
      expect(welcome).toBeTruthy();
    });

    test('should login with admin credentials and land on admin dashboard @smoke', async ({
      loginPage,
      page,
    }) => {
      await loginPage.login(Users.admin.email, Users.admin.password);
      await expect(page).toHaveURL(/.*\/admin\/dashboard/);
    });

    test('should persist session when Remember Me is checked @regression', async ({
      loginPage,
      dashboardPage,
    }) => {
      await loginPage.checkRememberMe();
      await loginPage.login(Users.standard.email, Users.standard.password);
      await dashboardPage.isLoaded();
      // In a real test you'd reload and check the session is still active
    });

  });

  // ── Negative Tests ──────────────────────────────────────────────────────────

  test.describe('Failed login', () => {

    test('should show error with invalid credentials @smoke', async ({ loginPage }) => {
      await loginPage.login(Users.invalid.email, Users.invalid.password);

      const error = await loginPage.getErrorMessage();
      expect(error).toContain(ErrorMessages.invalidCredentials);
    });

    test('should show error with correct email but wrong password @regression', async ({
      loginPage,
    }) => {
      await loginPage.login(Users.standard.email, 'WrongPassword999');

      const error = await loginPage.getErrorMessage();
      expect(error).toContain(ErrorMessages.invalidCredentials);
    });

    test('should show validation error when email is empty @regression', async ({ loginPage }) => {
      await loginPage.enterPassword(Users.standard.password);
      await loginPage.clickLoginButton();

      await loginPage.assertVisible(loginPage.emailError);
      const err = await loginPage.getEmailError();
      expect(err).toBeTruthy();
    });

    test('should show validation error when password is empty @regression', async ({ loginPage }) => {
      await loginPage.enterEmail(Users.standard.email);
      await loginPage.clickLoginButton();

      await loginPage.assertVisible(loginPage.passwordError);
      const err = await loginPage.getPasswordError();
      expect(err).toBeTruthy();
    });

    test('should show validation errors when both fields are empty @regression', async ({
      loginPage,
    }) => {
      await loginPage.clickLoginButton();

      await loginPage.assertVisible(loginPage.emailError);
      await loginPage.assertVisible(loginPage.passwordError);
    });

    test('should show error for invalid email format @regression', async ({ loginPage }) => {
      await loginPage.enterEmail('notanemail');
      await loginPage.enterPassword(Users.standard.password);
      await loginPage.clickLoginButton();

      const err = await loginPage.getEmailError();
      expect(err).toContain(ErrorMessages.invalidEmail);
    });

  });

  // ── UI / UX Tests ───────────────────────────────────────────────────────────

  test.describe('Login page UI', () => {

    test('should display all required page elements @smoke', async ({ loginPage }) => {
      await loginPage.assertVisible(loginPage.emailInput);
      await loginPage.assertVisible(loginPage.passwordInput);
      await loginPage.assertVisible(loginPage.loginButton);
      await loginPage.assertVisible(loginPage.forgotPasswordLink);
    });

    test('password field should be masked by default @regression', async ({ loginPage }) => {
      const type = await loginPage.getPasswordInputType();
      expect(type).toBe('password');
    });

    test('should toggle password visibility when show/hide is clicked @regression', async ({
      loginPage,
    }) => {
      await loginPage.enterPassword('SomePassword');
      await loginPage.togglePasswordVisibility();

      const type = await loginPage.getPasswordInputType();
      expect(type).toBe('text');
    });

    test('should navigate to forgot password page @regression', async ({ loginPage, page }) => {
      await loginPage.clickForgotPassword();
      await expect(page).toHaveURL(/.*\/forgot-password/);
    });

    test('page title should be correct @regression', async ({ loginPage }) => {
      await loginPage.assertTitle(/Sign In|Login/i);
    });

  });

  // ── Logout Tests ────────────────────────────────────────────────────────────

  test.describe('Logout', () => {

    // Uses the pre-authenticated fixture — skips doing login steps manually
    test('should logout and redirect to login page @smoke', async ({
      authenticatedPage,
      dashboardPage,
      loginPage,
    }) => {
      // authenticatedPage is already on /dashboard
      await dashboardPage.logout();

      // Should land back on /login
      await loginPage.assertUrl(/.*\/login/);
      await loginPage.isLoaded();
    });

    test('should not be able to go back to dashboard after logout @regression', async ({
      authenticatedPage,
      dashboardPage,
      page,
    }) => {
      await dashboardPage.logout();
      await page.goBack();

      // Should still be on login page (not dashboard)
      await expect(page).not.toHaveURL(/.*\/dashboard/);
    });

  });

});
