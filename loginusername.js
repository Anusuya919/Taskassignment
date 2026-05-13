
const { test, expect } = require('@playwright/test');

test('Locked user login shows error', async ({ page }) => {
  await page.goto('/');
  await page.fill('#user-name', 'locked_out_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Verify error message
  await expect(page.locator('[data-test="error"]')).toHaveText(/locked out/);
});
