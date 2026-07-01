import { expect, test } from "@playwright/test";

test("displays products on the home page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("a[href^='/products/']").first()).toBeVisible();
});

test("navigates to a product detail page", async ({ page }) => {
  await page.goto("/");
  const productLink = page.locator("a[href^='/products/']").first();
  const href = await productLink.getAttribute("href");
  await productLink.click();
  await expect(page).toHaveURL(href!);
  await expect(page.locator("main h1").first()).toBeVisible();
});

test("switches language via cookie", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "FR", exact: true }).click();
  await expect(page.getByRole("link", { name: "Accueil" })).toBeVisible();
});
