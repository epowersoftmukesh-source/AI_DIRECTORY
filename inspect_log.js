const { chromium } = require('@playwright/test');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('#username','rahulshettyacademy');
  await page.fill('#password','Learning@830$3mK2');
  await page.click('#signInBtn');
  await page.waitForTimeout(7000);
  console.log('URL:', page.url());
  const cards = await page.locator('.card-body').count();
  console.log('cards:', cards);
  for (let i = 0; i < cards; i++) {
    const card = page.locator('.card-body').nth(i);
    console.log('card', i, 'text=', (await card.locator('h4').innerText()).trim());
    console.log('button', i, 'text=', (await card.locator('button').innerText()).trim());
  }
  await browser.close();
})();