import { test, expect } from '@playwright/test';
import { testData } from '../test-data/test.data';
import { signUpPageLocators } from '../locators/sign-up-page-locators';


test('email field validation', async ({ page }) => {
  const signUpPage = new signUpPageLocators(page);
  await page.goto('https://get.preprod.xometry.eu/sign_up');
  
  await signUpPage.acceptCookiesButton.click();
  await signUpPage.fullNameField.fill(testData.validUser.fullName);
  await signUpPage.jobTitleField.fill(testData.validUser.jobTitle);
  await signUpPage.phoneField.fill(testData.validUser.phone);
  await signUpPage.signInButton.click();

  await expect(signUpPage.emailFieldAlert).toBeVisible();
});
