import { test, expect } from '@playwright/test';

test('visiting "/" should redirect to "/login"', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByTestId('email')).toBeVisible();
});

