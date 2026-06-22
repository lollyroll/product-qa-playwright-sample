import { test, expect } from '@playwright/test';

async function addTodo(page, title: string) {
  await page.getByPlaceholder('What needs to be done?').fill(title);
  await page.keyboard.press('Enter');
}

test.describe('Regression pack — todo workflows and edge cases', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('REG-001: user can add multiple todo items', async ({ page }) => {
    await addTodo(page, 'First task');
    await addTodo(page, 'Second task');
    await addTodo(page, 'Third task');

    await expect(page.getByTestId('todo-title')).toHaveText([
      'First task',
      'Second task',
      'Third task'
    ]);

    await expect(page.getByText('3 items left')).toBeVisible();
  });

  test('REG-002: completing one item does not complete all items', async ({ page }) => {
    await addTodo(page, 'Keep active');
    await addTodo(page, 'Mark completed');

    await page.getByText('Mark completed').locator('..').getByLabel('Toggle Todo').check();

    await expect(page.getByText('Keep active').locator('..')).not.toHaveClass(/completed/);
    await expect(page.getByText('Mark completed').locator('..')).toHaveClass(/completed/);
    await expect(page.getByText('1 item left')).toBeVisible();
  });

  test('REG-003: user can clear completed items', async ({ page }) => {
    await addTodo(page, 'Active task');
    await addTodo(page, 'Completed task');

    await page.getByText('Completed task').locator('..').getByLabel('Toggle Todo').check();
    await page.getByRole('button', { name: 'Clear completed' }).click();

    await expect(page.getByText('Completed task')).toBeHidden();
    await expect(page.getByText('Active task')).toBeVisible();
    await expect(page.getByText('1 item left')).toBeVisible();
  });

  test('REG-004: user can edit an existing todo item', async ({ page }) => {
    await addTodo(page, 'Original task');

    await page.getByText('Original task').dblclick();
    await page.locator('.todo-list li .edit').fill('Updated task');
    await page.keyboard.press('Enter');

    await expect(page.getByText('Updated task')).toBeVisible();
    await expect(page.getByText('Original task')).toBeHidden();
  });

  test('REG-005: user can delete a todo item', async ({ page }) => {
    await addTodo(page, 'Task to delete');

    const item = page.getByText('Task to delete').locator('..');
    await item.hover();
    await item.getByRole('button', { name: 'Delete' }).click();

    await expect(page.getByText('Task to delete')).toBeHidden();
  });

  test('REG-006: empty input should not create a todo item', async ({ page }) => {
    await page.getByPlaceholder('What needs to be done?').fill('   ');
    await page.keyboard.press('Enter');

    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });

  test('REG-007: mobile viewport supports basic add and complete workflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });

    await addTodo(page, 'Mobile task');
    await page.getByLabel('Toggle Todo').check();

    await expect(page.getByText('Mobile task')).toBeVisible();
    await expect(page.getByTestId('todo-item')).toHaveClass(/completed/);
  });
});
