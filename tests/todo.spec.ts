import { test, expect } from "@playwright/test";

test("user can add and complete a todo", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");

  const todoInput = page.getByPlaceholder("What needs to be done?");
  await todoInput.fill("Prepare QA portfolio");
  await todoInput.press("Enter");

  await expect(page.getByText("Prepare QA portfolio")).toBeVisible();

  await page.getByRole("checkbox", { name: "Toggle Todo" }).click();
  await expect(page.getByText("0 items left")).toBeVisible();
});

test("does not add a todo when the input is blank", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");

  const todoInput = page.getByPlaceholder("What needs to be done?");
  await todoInput.fill("   ");
  await todoInput.press("Enter");

  await expect(page.getByRole("listitem")).toHaveCount(0);
});
