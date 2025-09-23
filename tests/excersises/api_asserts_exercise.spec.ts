import { test, expect } from "@playwright/test";

test("Kontroly v response body", async ({ request }) => {
  const response = await request.patch(
    "https://tegb-backend-877a0b063d29.herokuapp.com/train"
  );

  const responseBody = await response.json();
  console.log(responseBody);
  expect(typeof responseBody.timestamp, "timestamp je string").toBe("string");
  expect(responseBody.id, "id ma spravnou hodnotu").toBe(1);
});
