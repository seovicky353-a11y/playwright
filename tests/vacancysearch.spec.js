const { test, expect } = require('@playwright/test');

test('Search Vacancy', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/');

    // Login
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    // Dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Recruitment
    await page.getByText('Recruitment', { exact: true }).click();

    // Vacancies
    await page.getByText('Vacancies', { exact: true }).click();

    await expect(page).toHaveURL(/viewJobVacancy/);

    // Job Title
    await page.locator('.oxd-select-text').nth(0).click();

    await page
        .getByRole('listbox')
        .locator('[role="option"]')
        .filter({ hasText: 'Account Assistant' })
        .click();

    // Vacancy
    await page.locator('.oxd-select-text').nth(1).click();

    await page
        .getByRole('listbox')
        .locator('[role="option"]')
        .filter({ hasText: 'Senior QA Lead' })
        .click();

    // Hiring Manager
    await page.locator('.oxd-select-text').nth(2).click();

    await page
        .getByRole('listbox')
        .locator('[role="option"]')
        .first()
        .click();

    // Status
    await page.locator('.oxd-select-text').nth(3).click();

    await page
        .getByRole('listbox')
        .locator('[role="option"]')
        .first()
        .click();

    // Search
    await page.getByRole('button', { name: 'Search' }).click();

    // Verify results
    await expect(page.locator('.oxd-table')).toBeVisible();

});