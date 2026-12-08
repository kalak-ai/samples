import { expect, test } from "@playwright/test";

test("the main navigation leads to the About page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("About");
});

test("the Contact sales button shows from 1024 pixels wide and Careers is hidden at 375", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 800 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Contact sales" })).toBeVisible();
  await page.setViewportSize({ width: 1023, height: 800 });
  await expect(page.getByRole("button", { name: "Contact sales" })).toBeHidden();
  await page.setViewportSize({ width: 375, height: 800 });
  await expect(page.getByRole("link", { name: "Careers" })).toBeHidden();
});

test("an element is added by script after the page has loaded", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Added by script after load")).toBeVisible();
});

test("the Throw an error button throws Boom", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await page.getByRole("button", { name: "Throw an error" }).click();
  await page.getByRole("button", { name: "Reject a promise" }).click();
  await expect.poll(() => errors).toEqual(["Boom", "Nobody handles this"]);
});

test("the dialog from Headless UI opens and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Shipping info" }).click();
  const title = page.getByRole("dialog").getByRole("heading", { name: "Shipping" });
  await expect(title).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(title).toBeHidden();
});

// These flaws are planted on purpose, for the Studio's checks to find. Do not fix them.
test("the planted flaws are there", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeGreaterThan(375);
  const favourite = await page.getByRole("button", { name: "Add to favourites" }).boundingBox();
  expect(favourite).toMatchObject({ width: 24, height: 24 });
  await expect(page.getByText("Prices include tax")).toHaveCSS("color", "rgb(200, 204, 210)");
  const unnamed = page.getByRole("navigation", { name: "Main" }).locator("button").first();
  await expect(unnamed).toHaveAccessibleName("");
});

test("the animation page runs its clocks", async ({ page }) => {
  await page.goto("/animations");
  await expect(page.getByText("This message hides after 3 seconds")).toBeVisible();
  await expect(page.getByText("Updated 5 minutes ago")).toBeVisible();
  await expect(page.getByText(/Worker ticks: [1-9]/)).toBeVisible();
  await expect(page.getByText("This message hides after 3 seconds")).toBeHidden({ timeout: 5000 });
  await expect(page.getByLabel("Bouncing dot").locator("svg")).toBeVisible();
  expect(await page.locator("video").evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);
});

test("the home page counts a view with a call to another host", async ({ page }) => {
  const calls: string[] = [];
  await page.route("https://example.com/**", (route) => {
    calls.push(route.request().url());
    return route.fulfill({ status: 204 });
  });
  await page.goto("/");
  await expect.poll(() => calls).toContain("https://example.com/collect?page=%2F");
});

test("a product's page shows one card used on its own, the next product", async ({ page }) => {
  await page.goto("/products/linen-apron");
  const suggestion = page.getByRole("region", { name: "You may also like" });
  await expect(suggestion.getByRole("article")).toHaveCount(1);
  await expect(suggestion.getByRole("heading", { level: 3 })).toHaveText("Oak Cutting Board");
});
