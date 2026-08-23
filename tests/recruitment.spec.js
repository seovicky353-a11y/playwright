const { test, expect } = require('@playwright/test');

test('Recruitment - Vacancies', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');

    // Login
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    // Verify Dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Go to Recruitment
    await page.getByText('Recruitment').click();

    // Select Vacancies
    await page.getByText('Vacancies').click();

    // Verify Vacancies page
    await expect(page).toHaveURL(/viewJobVacancy/);
});