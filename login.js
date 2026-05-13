
const { test, expect } = require('@playwright/test');

test('Valid login and checkout flow', async ({ page }) => {

  await page.goto('/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL(/inventory.html/);
 await page.click('text=Add to cart', { index: 0 });
  await page.click('text=Add to cart', { index: 1 });
 await page.click('.shopping_cart_link');
 const cartItems = await page.locator('.cart_item').count();
  expect(cartItems).toBe(2);
  await page.click('#checkout');
  await page.fill('#first-name', 'John');
  await page.fill('#last-name', 'Doe');
  await page.fill('#postal-code', '12345');
  await page.click('#continue');
  await page.click('#finish');
await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
x