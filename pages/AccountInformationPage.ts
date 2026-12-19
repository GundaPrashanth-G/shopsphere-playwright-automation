import { Page, Locator } from '@playwright/test';

export class AccountInformationPage {
    readonly page: Page;

    // Account Information
    readonly titleMr: Locator;
    readonly passwordInput: Locator;
    readonly dayDropdown: Locator;
    readonly monthDropdown: Locator;
    readonly yearDropdown: Locator;
    readonly newsletterCheckbox: Locator;
    readonly offersCheckbox: Locator;

    // Address Information
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly addressInput: Locator;
    readonly countryDropdown: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;

    // Create Account
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.titleMr = page.locator('#id_gender1');
        this.passwordInput = page.locator('#password');

        this.dayDropdown = page.locator('#days');
        this.monthDropdown = page.locator('#months');
        this.yearDropdown = page.locator('#years');

        this.newsletterCheckbox = page.locator('#newsletter');
        this.offersCheckbox = page.locator('#optin');

        this.firstNameInput = page.locator('#first_name');
        this.lastNameInput = page.locator('#last_name');
        this.companyInput = page.locator('#company');
        this.addressInput = page.locator('#address1');
        this.countryDropdown = page.locator('#country');
        this.stateInput = page.locator('#state');
        this.cityInput = page.locator('#city');
        this.zipcodeInput = page.locator('#zipcode');
        this.mobileNumberInput = page.locator('#mobile_number');

        this.createAccountButton = page.getByRole('button', {
            name: 'Create Account'
        });
    }

    async fillAccountInformation(user: {
    password: string;
    day: string;
    month: string;
    year: string;
}) {
    await this.titleMr.check();
    await this.passwordInput.fill(user.password);

    await this.dayDropdown.selectOption(user.day);
    await this.monthDropdown.selectOption(user.month);
    await this.yearDropdown.selectOption(user.year);

    await this.newsletterCheckbox.check();
    await this.offersCheckbox.check();
}

    async fillAddressInformation(user: {
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
}) {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.addressInput.fill(user.address);

    await this.countryDropdown.selectOption({ label: user.country });

    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileNumberInput.fill(user.mobileNumber);
}

    async createAccount() {
        await this.createAccountButton.click();
    }
}