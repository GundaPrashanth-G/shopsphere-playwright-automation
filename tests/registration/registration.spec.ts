import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../../pages/RegistrationPage';
import { AccountInformationPage } from '../../pages/AccountInformationPage';
import { registrationData } from '../../test-data/registrationData';
import { generateUniqueEmail } from '../../utils/testDataGenerator';

test('TC_REG_001 - Verify user signup', async ({ page }) => {

    // Initialize Page Object
    const registrationPage = new RegistrationPage(page);

    // Generate unique test email
    const email = generateUniqueEmail('complete');

    // Navigate to signup page
    await registrationPage.navigateToSignup();

    // Enter signup details
    await registrationPage.enterSignupDetails(
        'Prashanth',
        email
    );

    // Click signup
    await registrationPage.clickSignup();

    // Verify account information page
    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();

});

//second test case
// TC_REG_002 - Verify signup with existing email

test('TC_REG_002 - Verify signup with existing email', async ({ page }) => {

    // Initialize Page Object
    const registrationPage = new RegistrationPage(page);

    // Navigate to signup page
    await registrationPage.navigateToSignup();

    // Enter existing registered email
    await registrationPage.enterSignupDetails(
    'PRASHANTH',
    'PRASHANTH@GMAIL.COM'
    );

    // Click signup
    await registrationPage.clickSignup();

    // Verify error message
    await expect(
        page.getByText('Email Address already exist!')
    ).toBeVisible();

});

// TC_REG_003 - Verify signup with invalid email

test('TC_REG_003 - Verify signup with invalid email', async ({ page }) => {

    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    await registrationPage.enterSignupDetails(
        'Prashanth',
        'prashanthgmail.com'
    );

    await registrationPage.clickSignup();

    // Verify browser blocks invalid email submission
    await expect(
        registrationPage.emailInput
    ).toBeFocused();

});

test('TC_REG_004 - Verify signup with empty name and email', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    // Click signup without entering name or email
    await registrationPage.clickSignup();

    // Verify both fields remain empty
    await expect(registrationPage.nameInput).toHaveValue('');
    await expect(registrationPage.emailInput).toHaveValue('');
});

test('TC_REG_005 - Verify signup with empty name', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    await registrationPage.emailInput.fill(
        `prashanth_${Date.now()}@example.com`
    );

    await registrationPage.clickSignup();

    // Verify that the name field is still empty
    await expect(registrationPage.nameInput).toHaveValue('');

    // Verify that browser validation considers the name field invalid
    const isValid = await registrationPage.nameInput.evaluate(
        (element: HTMLInputElement) => element.checkValidity()
    );

    expect(isValid).toBe(false);
});

test('TC_REG_006 - Verify signup with empty email', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    // Enter name but leave email empty
    await registrationPage.nameInput.fill('Prashanth');

    await registrationPage.clickSignup();

    // Verify email field is empty
    await expect(registrationPage.emailInput).toHaveValue('');

    // Verify browser validation rejects the empty email
    const isValid = await registrationPage.emailInput.evaluate(
        (element: HTMLInputElement) => element.checkValidity()
    );

    expect(isValid).toBe(false);
});

test('TC_REG_007 - Verify signup with spaces-only name', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `spaces_${Date.now()}@example.com`;

    await registrationPage.enterSignupDetails('   ', email);

    await registrationPage.clickSignup();

    // Verify whether the application allows spaces-only name
    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});

test('TC_REG_008 - Verify signup with leading and trailing spaces', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `spaces_${Date.now()}@example.com`;

    await registrationPage.enterSignupDetails(
        '  Prashanth  ',
        email
    );

    await registrationPage.clickSignup();

    // Verify navigation to account information
    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});

test('TC_REG_009 - Verify signup with numbers in name', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `numbers_${Date.now()}@example.com`;

    await registrationPage.enterSignupDetails(
        'Prashanth123',
        email
    );

    await registrationPage.clickSignup();

    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});

test('TC_REG_010 - Verify signup with special characters in name', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `special_${Date.now()}@example.com`;

    await registrationPage.enterSignupDetails(
        'Prashanth@123',
        email
    );

    await registrationPage.clickSignup();

    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});

test('TC_REG_011 - Verify signup with extremely long name', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `longname_${Date.now()}@example.com`;
    const longName = 'A'.repeat(257);

    await registrationPage.enterSignupDetails(longName, email);

    await registrationPage.clickSignup();

    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});

test('TC_REG_012 - Verify signup with single-character name', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `single_${Date.now()}@example.com`;

    await registrationPage.enterSignupDetails('A', email);

    await registrationPage.clickSignup();

    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});

test('TC_REG_013 - Verify signup with plus sign in email', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `prashanth+test${Date.now()}@example.com`;

    await registrationPage.enterSignupDetails(
        'Prashanth',
        email
    );

    await registrationPage.clickSignup();

    // Verify signup proceeds to account information
    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});

test('TC_REG_014 - Verify signup with uppercase email', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `PRASHANTH${Date.now()}@EXAMPLE.COM`;

    await registrationPage.enterSignupDetails(
        'Prashanth',
        email
    );

    await registrationPage.clickSignup();

    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});

test('TC_REG_015 - Verify signup with email containing subdomain', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);

    await registrationPage.navigateToSignup();

    const email = `prashanth_${Date.now()}@mail.example.com`;

    await registrationPage.enterSignupDetails('Prashanth', email);
    await registrationPage.clickSignup();

    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();
});




test('TC_REG_016 - Verify complete user registration', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    const accountPage = new AccountInformationPage(page);

    const user = registrationData.validUser;
    const email = `complete_${Date.now()}@example.com`;

    // Navigate to signup
    await registrationPage.navigateToSignup();

    // Enter signup details
    await registrationPage.enterSignupDetails(user.name, email);
    await registrationPage.clickSignup();

    // Verify Account Information page
    await expect(
        page.getByText('Enter Account Information', { exact: false })
    ).toBeVisible();

    // Fill account information
    await accountPage.fillAccountInformation(user);

    // Fill address information using test data
    await accountPage.fillAddressInformation(user);

    // Create account
    await accountPage.createAccount();

    // Verify account creation
    await expect(
        page.getByText('Account Created!', { exact: true })
    ).toBeVisible();

    // Continue
    await page.getByText('Continue', { exact: true }).click();

    // Verify logged-in user
    await expect(
        page.getByText(`Logged in as ${user.name}`, { exact: false })
    ).toBeVisible();
});