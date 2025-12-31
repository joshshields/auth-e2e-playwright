import { test, expect } from '@playwright/test';

async function clearAuth(page: any) {
    await page.addInitScript(() => {
      // Clear auth once per test context, but NOT again on page.reload().
      // sessionStorage survives reloads in the same tab.
      const clearedFlag = 'pw_auth_cleared';
      if (sessionStorage.getItem(clearedFlag) === '1') return;
  
      localStorage.removeItem('auth_token');
      sessionStorage.setItem(clearedFlag, '1');
    });
  }

test('unauthenticated redirect', async ({ page }) => {
  await clearAuth(page);
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login$/);
});

test('successful login', async ({ page }) => {
  await clearAuth(page);
  await page.goto('/login');
  await page.getByTestId('email').fill('test@example.com');
  await page.getByTestId('password').fill('password123');
  await page.getByTestId('login-submit').click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByTestId('dashboard-title')).toBeVisible();
});

test('invalid login', async ({ page }) => {
  await clearAuth(page);
  await page.goto('/login');
  await page.getByTestId('email').fill('wrong@example.com');
  await page.getByTestId('password').fill('wrongpassword');
  await page.getByTestId('login-submit').click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByTestId('login-error')).toContainText('Invalid credentials');
});

test('session persistence', async ({ page }) => {
  await clearAuth(page);
  await page.goto('/login');
  await page.getByTestId('email').fill('test@example.com');
  await page.getByTestId('password').fill('password123');
  await page.getByTestId('login-submit').click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.reload();
  await expect(page).toHaveURL(/\/dashboard$/);
  await expect(page.getByTestId('dashboard-title')).toBeVisible();
});

test('logout', async ({ page }) => {
  await clearAuth(page);
  await page.goto('/login');
  await page.getByTestId('email').fill('test@example.com');
  await page.getByTestId('password').fill('password123');
  await page.getByTestId('login-submit').click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.getByTestId('logout').click();
  await expect(page).toHaveURL(/\/login$/);
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login$/);
});
