import { expect, test } from "@playwright/test";

// A recorded scenario of four steps: open the shop, read a card, sign up, see the toast and the name.
test("a new customer signs up", async ({ page }) => {
  await test.step("1. open the shop", async () => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
  });
  await test.step("2. open the first card's detail", async () => {
    await page.getByRole("article").first().getByRole("button", { name: "More" }).click();
    await expect(page.getByRole("article").first()).toContainText("Handmade in small batches.");
  });
  await test.step("3. fill in the form", async () => {
    await page.getByLabel("Name").fill("Ada");
    await page.getByLabel("Email").fill("ada@example.com");
    await page.getByLabel("Password").fill("correct horse");
  });
  await test.step("4. send it and see the result", async () => {
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page.getByRole("status")).toHaveText("Saved");
    await expect(page.getByText("Signed in as Ada")).toBeVisible();
  });
});
