const { test, expect } = require('@playwright/test');

test('Search and Edit Vacancy Description', async ({ page }) => {

    // Open OrangeHRM
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    // Login
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');

    await page.getByRole('button', { name: 'Login' }).click();

    // Verify Dashboard
    await expect(page).toHaveURL(/dashboard/);

    // Recruitment
    await page.getByText('Recruitment', { exact: true }).click();

    // Vacancies
    await page.getByText('Vacancies', { exact: true }).click();

    await expect(page).toHaveURL(/viewJobVacancy/);

    // ==========================================
    // Job Title - select first available option
    // ==========================================

    await page.locator('.oxd-select-text').nth(0).click();

    await page
        .getByRole('listbox')
        .locator('[role="option"]')
        .first()
        .click();

    // ==========================================
    // Vacancy - select first available option
    // ==========================================

    await page.locator('.oxd-select-text').nth(1).click();

    await page
        .getByRole('listbox')
        .locator('[role="option"]')
        .first()
        .click();

    // ==========================================
    // Hiring Manager
    // ==========================================

    await page.locator('.oxd-select-text').nth(2).click();

    await page
        .getByRole('listbox')
        .locator('[role="option"]')
        .first()
        .click();

    // ==========================================
    // Status
    // ==========================================

    await page.locator('.oxd-select-text').nth(3).click();

    await page
        .getByRole('listbox')
        .locator('[role="option"]')
        .first()
        .click();

    // ==========================================
    // Search
    // ==========================================

    await page.getByRole('button', { name: 'Search' }).click();

    // Wait for search operation to complete
    await page.waitForTimeout(2000);

    // Check whether a record was found
    const rows = page.locator('.oxd-table-body .oxd-table-row');

    const rowCount = await rows.count();

    console.log('Records found:', rowCount);

    // Stop with a clear message if no record exists
    expect(rowCount).toBeGreaterThan(0);

    // ==========================================
    // Edit first matching record
    // ==========================================

    const firstRow = rows.first();

    await firstRow.locator('.bi-pencil-fill').click();

    // ==========================================
    // Add name in Description
    // ==========================================

    await page.locator('textarea').last().fill('Vignesh Kumar');

    // ==========================================
    // Save
    // ==========================================

    await page.getByRole('button', { name: 'Save' }).click();

    console.log('Vacancy description updated successfully');
});