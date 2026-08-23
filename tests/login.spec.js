import { test, expect } from '@playwright/test';

test('OrangeHRM Login Test', async ({ page }) => {

  // Open OrangeHRM login page
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );

  // Enter username
  await page.getByPlaceholder('Username').fill('Admin');

  // Enter password
  await page.getByPlaceholder('Password').fill('admin123');

  // Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify successful login
  await expect(page).toHaveURL(/dashboard/);

  // Verify Dashboard is displayed
  await expect(
    page.getByRole('heading', { name: 'Dashboard' })
  ).toBeVisible();

});