const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('Learning@830$3mK2');
  await page.locator('#signInBtn').click();
  await page.waitForURL('**/angularpractice/shop**', { timeout: 20000 });
  const cards = await page.locator('.card-body').count();
  console.log('cards', cards);
  for (let i = 0; i < cards; i++) {
    const c = page.locator('.card-body').nth(i);
    const title = await c.locator('h4').innerText();
    const buttonText = await c.locator('button').innerText();
    console.log(i, title, buttonText);
  }
  await browser.close();
})();