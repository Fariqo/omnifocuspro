# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\app.spec.js >> Omni Focus Pro V45 E2E Tests >> Okuyucu (RSVP) modulunde metin islenebilmeli
- Location: tests\app.spec.js:10:5

# Error details

```
Error: expect(locator).not.toHaveText(expected) failed

Locator:  locator('#readerDisplay')
Expected: not "HAZIR"
Received: "HAZIR"
Timeout:  5000ms

Call log:
  - Expect "not toHaveText" with timeout 5000ms
  - waiting for locator('#readerDisplay')
    14 × locator resolved to <div id="readerDisplay" class="reader-word">HAZIR</div>
       - unexpected value "HAZIR"

```

```yaml
- text: HAZIR
```

# Test source

```ts
  1  | ﻿const { test, expect } = require('@playwright/test');
  2  | 
  3  | test.describe('Omni Focus Pro V45 E2E Tests', () => {
  4  |     
  5  |     test('Uygulama basariyla yuklenmeli ve Service Worker kayit olmali', async ({ page }) => {
  6  |         await page.goto('http://localhost:3000');
  7  |         await expect(page).toHaveTitle(/Omni Focus Pro/);
  8  |     });
  9  | 
  10 |     test('Okuyucu (RSVP) modulunde metin islenebilmeli', async ({ page }) => {
  11 |         await page.goto('http://localhost:3000');
  12 |         
  13 |         // 1. Gelecek olan tüm uyarıları (alert) önceden kabul et
  14 |         page.on('dialog', async dialog => {
  15 |             await dialog.accept();
  16 |         });
  17 |         
  18 |         // 2. Playwright engellerini aşıp doğrudan tarayıcının DOM motoruna emir veriyoruz
  19 |         await page.evaluate(() => {
  20 |             // Kutuyu JavaScript ile zorla doldur
  21 |             document.getElementById('readerInput').value = 'Bu mutlak bir zafer metnidir.';
  22 |             
  23 |             // Butonu HTML yapısından bulup JavaScript ile zorla tıkla
  24 |             document.querySelector('button[onclick="OmniReader.processText()"]').click();
  25 |         });
  26 |         
  27 |         // 3. Yazının anında değiştiğini onayla
> 28 |         await expect(page.locator('#readerDisplay')).not.toHaveText('HAZIR', { timeout: 5000 });
     |                                                          ^ Error: expect(locator).not.toHaveText(expected) failed
  29 |     });
  30 | });
```