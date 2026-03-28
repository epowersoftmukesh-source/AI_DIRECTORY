const { test, expect } = require('@playwright/test');

test('Rahul Shetty Academy - Login, Add iPhone X to Cart, Checkout', async ({ page }) => {
  // Navigate to login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Sign in with demo credentials from screenshot
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('Learning@830$3mK2');
  await page.locator('#signInBtn').click();

  // Wait for navigation to dashboard or products
  await page.waitForURL('**/angularpractice/shop**', { timeout: 20000 });

  // Wait for products to load (use a more reliable selector)
  await page.waitForSelector('.card-body', { timeout: 20000 });

  // Find and click "Add to Cart" for iPhone X via explicit card loop
  const products = page.locator('.card');
  const count = await products.count();
  let found = false;

  for (let i = 0; i < count; i++) {
    const card = products.nth(i);
    const title = (await card.locator('h4').textContent())?.trim();
    if (title && title.toLowerCase().includes('iphone x')) {
      // Clicking the first button in that card
      await card.locator('button').first().click();
      found = true;
      break;
    }
  }

  if (!found) {
    throw new Error('iphone X product card not found');
  }

  // Go to cart page via the visible checkout badge in page header
  const checkoutNav = page.locator('text=Checkout ( 1 )');
  await expect(checkoutNav).toBeVisible({ timeout: 15000 });
  await checkoutNav.click();

  // Wait for cart item to appear (more robust than exact URL)
  await expect(page.locator('h4:has-text("iphone X")')).toBeVisible({ timeout: 15000 });

  // Verify iPhone X is in cart (no .cartSection wrapper assumed here)
  await expect(page.locator('h4:has-text("iphone X")')).toBeVisible({ timeout: 15000 });

  // Proceed to payment/confirmation (click the cart page button, not the top nav badge)
  const proceedCheckoutButton = page.locator('button.btn.btn-success:has-text("Checkout")').last();
  await expect(proceedCheckoutButton).toBeVisible({ timeout: 15000 });
  await proceedCheckoutButton.click();

  // Wait for delivery location form
  await page.waitForSelector('#country', { timeout: 15000 });
  await page.locator('#country').fill('India');

  // Wait for suggestions to render and pick first available option
  const suggestionItems = page.locator('.suggestions li');
  if (await suggestionItems.count() > 0) {
    const firstSuggestion = suggestionItems.first();
    await expect(firstSuggestion).toBeVisible({ timeout: 15000 });
    await firstSuggestion.click();
  } else {
    // no suggestions displayed; type and keep value
    await page.locator('#country').press('Enter');
  }

  // Ensure any suggestion overlay is closed before clicking purchase
  const suggestions = page.locator('.suggestions');
  if (await suggestions.count() > 0) {
    await suggestions.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
  }

  // Purchase button is an input[type=submit] in this app
  const purchaseInput = page.locator('input.btn.btn-success[type="submit"][value="Purchase"]');
  await page.waitForSelector('input.btn.btn-success[type="submit"][value="Purchase"]', { timeout: 15000 });
  await expect(purchaseInput).toBeVisible({ timeout: 15000 });
  await purchaseInput.click();

  // Confirm success message
  await expect(page.locator('.alert-success')).toContainText('Success! Thank you! Your order will be delivered in next few weeks :-).', { timeout: 15000 });
});