import { test, expect } from '@playwright/test';

test.describe('Sanity pack — core todo workflow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('SAN-001: user can add a new todo item', async ({ page }) => {
    await page.getByPlaceholder('What needs to be done?').fill('Review release checklist');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('todo-title')).toHaveText(['Review release checklist']);
    await expect(page.getByText('1 item left')).toBeVisible();
  });

  test('SAN-002: user can complete a todo item', async ({ page }) => {
    await page.getByPlaceholder('What needs to be done?').fill('Validate main workflow');
    await page.keyboard.press('Enter');

    await page.getByLabel('Toggle Todo').check();

    await expect(page.getByTestId('todo-item')).toHaveClass(/completed/);
    await expect(page.getByText('0 items left')).toBeVisible();
  });

  test('SAN-003: user can filter active and completed items', async ({ page }) => {
    await page.getByPlaceholder('What needs to be done?').fill('Active item');
    await page.keyboard.press('Enter');

    await page.getByPlaceholder('What needs to be done?').fill('Completed item');
    await page.keyboard.press('Enter');

    await page.getByText('Completed item').locator('..').getByLabel('Toggle Todo').check();

    await page.getByRole('link', { name: 'Active' }).click();
    await expect(page.getByText('Active item')).toBeVisible();
    await expect(page.getByText('Completed item')).toBeHidden();

    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(page.getByText('Completed item')).toBeVisible();
    await expect(page.getByText('Active item')).toBeHidden();
  });
});
