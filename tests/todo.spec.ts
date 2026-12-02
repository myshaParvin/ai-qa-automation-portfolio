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

test("user can add multiple todos", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");

  const todoInput = page.getByPlaceholder("What needs to be done?");
  const todos = ["Review app behavior", "Write test cases", "Update portfolio"];

  for (const todo of todos) {
    await todoInput.fill(todo);
    await todoInput.press("Enter");
  }

  await expect(page.locator(".todo-list").getByRole("listitem")).toHaveCount(
    todos.length,
  );

  for (const todo of todos) {
    await expect(page.getByText(todo)).toBeVisible();
  }

  await expect(page.getByText("3 items left")).toBeVisible();
});
