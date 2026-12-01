
import { test, expect } from '@playwright/test';

test.describe('Login Functionality', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
  });

  test('Valid Login', async ({ page }) => {
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('SuperSecretPassword!');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/secure/);
    await expect(
      page.getByText('You logged into a secure area!')
    ).toBeVisible();
  });

  test('Invalid Password', async ({ page }) => {
    await page.getByLabel('Username').fill('tomsmith');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Your password is invalid!')
    ).toBeVisible();
  });

  test('Empty Login Fields', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Your username is invalid!')
    ).toBeVisible();
  });

});
