//failing_tests.spec.ts

import { test, expect } from "@playwright/test";

test("Padající kontrola", async ({ page }) => {
  let username = "petr";
  await page.goto("https://tredgate.com/pmtool");
  username = "Jana";
  await expect(page.locator("#not_existing")).toBeVisible();
});

// ! Ukázat jak vypadají chybějící awaity
test("Padající akce", async ({ page }) => {
  page.goto("https://tredgate.com/pmtool");
  //   expect(page.locator("#not_existing")).toBeVisible();
  page.locator("#not_existing").click();
  page.locator("#not_existing").click();
  page.locator("#not_existing").click();
  page.locator("#not_existing").click();
});
