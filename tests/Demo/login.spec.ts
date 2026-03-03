import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('test', async ({ page }) => {

  const loginPage = new LoginPage(page);

  loginPage.gotoLoginPage();
  loginPage.login('tomsmith','SuperSecretPassword');
  // await page.goto('https://the-internet.herokuapp.com/login');
  // await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  // await page.getByRole('textbox', { name: 'Password' }).click();
  // await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  // await page.getByRole('button', { name: 'Login' }).click();

});