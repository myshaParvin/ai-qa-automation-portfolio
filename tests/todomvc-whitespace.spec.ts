import { test, expect } from "@playwright/test";

test("does not add a todo when the input is blank", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");

  const todoInput = page.getByPlaceholder("What needs to be done?");
  await todoInput.fill("   ");
  await todoInput.press("Enter");

  await expect(page.getByRole("listitem")).toHaveCount(0);
});
