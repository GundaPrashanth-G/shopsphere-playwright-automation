import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { loginData } from '../../test-data/loginData';

test.describe('Login & Authentication Module', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
    });

    // TC_LOGIN_001
    test('TC_LOGIN_001 - Verify login page loads successfully', async ({ page }) => {
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.loginEmail).toBeVisible();
        await expect(loginPage.loginPassword).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });

    // TC_LOGIN_002
    test('TC_LOGIN_002 - Login with valid credentials', async () => {
        await loginPage.login(
            loginData.validUser.email,
            loginData.validUser.password
        );

        await expect(loginPage.loggedInAs).toBeVisible();
        await expect(loginPage.logoutButton).toBeVisible();
    });

    // TC_LOGIN_003
    test('TC_LOGIN_003 - Login with invalid email', async () => {
        await loginPage.login(
            loginData.invalidEmail.email,
            loginData.invalidEmail.password
        );

        await expect(loginPage.loginErrorMessage).toBeVisible();
    });

    // TC_LOGIN_004
    test('TC_LOGIN_004 - Login with invalid password', async () => {
        await loginPage.login(
            loginData.invalidPassword.email,
            loginData.invalidPassword.password
        );

        await expect(loginPage.loginErrorMessage).toBeVisible();
    });

    // TC_LOGIN_005
    test('TC_LOGIN_005 - Login with invalid email and password', async () => {
        await loginPage.login(
            loginData.invalidCredentials.email,
            loginData.invalidCredentials.password
        );

        await expect(loginPage.loginErrorMessage).toBeVisible();
    });

    // TC_LOGIN_006
test('TC_LOGIN_006 - Login with both fields empty', async ({ page }) => {
    await loginPage.login(
        loginData.emptyCredentials.email,
        loginData.emptyCredentials.password
    );

    await expect(loginPage.loginEmail).toBeVisible();
    await expect(loginPage.loginPassword).toBeVisible();
    await expect(page).toHaveURL(/login/);
});

    // TC_LOGIN_007
    test('TC_LOGIN_007 - Login with empty email', async () => {
        await loginPage.login(
            loginData.emptyEmail.email,
            loginData.emptyEmail.password
        );

        await expect(loginPage.loginEmail).toBeVisible();
        await expect(loginPage.logoutButton).toHaveCount(0);
    });

    // TC_LOGIN_008
    test('TC_LOGIN_008 - Login with empty password', async () => {
        await loginPage.login(
            loginData.emptyPassword.email,
            loginData.emptyPassword.password
        );

        await expect(loginPage.logoutButton).toHaveCount(0);
    });

    // TC_LOGIN_009
    test('TC_LOGIN_009 - Verify invalid email format validation', async () => {
        await loginPage.login(
            loginData.invalidEmailFormat.email,
            loginData.invalidEmailFormat.password
        );

        await expect(loginPage.loginEmail).toBeVisible();
        await expect(loginPage.logoutButton).toHaveCount(0);
    });

    // TC_LOGIN_010
test('TC_LOGIN_010 - Verify successful logout', async () => {
    await loginPage.login(
        loginData.validUser.email,
        loginData.validUser.password
    );

    await expect(loginPage.logoutButton).toBeVisible();

    await loginPage.logout();

    await expect(loginPage.logoutButton).toHaveCount(0);
    await expect(loginPage.loginEmail).toBeVisible();
});

    // TC_LOGIN_011
test('TC_LOGIN_011 - Login again after logout', async () => {
    await loginPage.login(
        loginData.validUser.email,
        loginData.validUser.password
    );

    await expect(loginPage.logoutButton).toBeVisible();

    await loginPage.logout();

    // Wait until the login form is available again
    await expect(loginPage.loginEmail).toBeVisible();
    await expect(loginPage.loginPassword).toBeVisible();

    // Login again
    await loginPage.login(
        loginData.validUser.email,
        loginData.validUser.password
    );

    await expect(loginPage.logoutButton).toBeVisible();
});


    // TC_LOGIN_012
    test('TC_LOGIN_012 - Verify browser back navigation after logout', async ({ page }) => {
        await loginPage.login(
            loginData.validUser.email,
            loginData.validUser.password
        );

        await loginPage.logout();

        await page.goBack();

        await expect(loginPage.logoutButton).toHaveCount(0);
    });

});