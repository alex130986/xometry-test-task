import { Page, Locator } from '@playwright/test';

export class signUpPageLocators {
    constructor(private readonly page: Page) {
    }
    get acceptCookiesButton(): Locator {
        return this.page.locator('[data-testid="uc-accept-all-button"]');
    }
    get fullNameField(): Locator {
        return this.page.locator('[data-testid="SignUpForm__Name--Input"]');
    }

    get jobTitleField(): Locator {
        return this.page.locator('[data-testid="SignUpForm__JobTitle--Input"]');
    }

    get phoneField(): Locator {
        return this.page.locator('[data-testid="SignUpForm__Phone--Input"]');
    }

    get signInButton(): Locator {
        return this.page.locator('[data-testid="SignUpForm__Submit--Button"]');
    }

    get emailFieldAlert(): Locator {
        return this.page.locator('//*[@id="email_help"]');
    }
}