import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await expect(page.getByText('Visible Title')).toBeVisible();

  const syncPromise = new Promise((res,rej)=>{
    page.on("console", (msg)=>{
      if (msg.text()==="clicked") {
        res(true)
      }
    })
  })
  const asyncPromise = new Promise((res,rej)=>{
    page.on("console", (msg)=>{
      if (msg.text()==="waited") {
        res(true)
      }
    })
  })
  await page.getByRole('button', { name: 'Click' }).click();
  await expect(syncPromise).resolves.toBe(true);
  await page.getByRole('button', { name: 'async call' }).click({timeout:3000});
  await expect(asyncPromise).resolves.toBe(true);
});