import { test } from "@playwright/test";

test("Open project", async ({ page }) => {
  await page.goto("https://tredgate.com/pmtool/");
  await page.locator("#username").fill("playwright_jaro24");
  await page.locator("#password").fill("Playwright!2024");
  await page.locator(".btn").click();
  await page.locator("#Projects").click();
});

test("Open webtrain and select", async ({ page }) => {
  await page.goto("https://tredgate.com/webtrain/contact.html ");
  await page.locator("#full-name").fill("David Marcaník");
  await page.locator("#email").fill("dmarcanik@gmail.com");
  await page.locator("#contact-date").fill("2025-12-30");
  await page.locator("#role").selectOption("instructor");
  await page.locator("#comments").fill("Komentář");
  await page.locator("#newsletter").check();
  await page.locator('[data-testid="button-submit"]').click();
});
