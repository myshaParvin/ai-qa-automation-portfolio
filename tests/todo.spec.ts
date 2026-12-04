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

test("user can filter todos by status", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");

  const input = page.getByPlaceholder("What needs to be done?");
  const activeTodo = "Review app behavior";
  const completedTodo = "Write test cases";

  await input.fill(activeTodo);
  await input.press("Enter");
  await input.fill(completedTodo);
  await input.press("Enter");

  const completedRow = page
    .locator(".todo-list li")
    .filter({ hasText: completedTodo });

  await completedRow.getByRole("checkbox").check();

  const filters = page.locator(".filters");

  await filters.getByRole("link", { name: "Active" }).click();
  await expect(page.locator(".todo-list li")).toHaveCount(1);
  await expect(page.getByText(activeTodo)).toBeVisible();

  await filters.getByRole("link", { name: "Completed" }).click();
  await expect(page.locator(".todo-list li")).toHaveCount(1);
  await expect(page.getByText(completedTodo)).toBeVisible();

  await filters.getByRole("link", { name: "All" }).click();
  await expect(page.locator(".todo-list li")).toHaveCount(2);
});

test("user can edit an existing todo", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");

  const originalTodo = "Review app behavior";
  const updatedTodo = "Review app behavior carefully";
  const input = page.getByPlaceholder("What needs to be done?");

  await input.fill(originalTodo);
  await input.press("Enter");

  await page.getByText(originalTodo, { exact: true }).dblclick();

  const editInput = page.locator(".todo-list li input.edit");
  await editInput.fill(updatedTodo);
  await editInput.press("Enter");

  await expect(page.getByText(updatedTodo, { exact: true })).toBeVisible();
  await expect(page.getByText(originalTodo, { exact: true })).toHaveCount(0);
});
