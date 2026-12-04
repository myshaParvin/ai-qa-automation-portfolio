import { expect, test, type Page } from "@playwright/test";

const targetUrl = "https://todomvc.com/examples/react/dist/";
async function addTodo(page: Page, title: string): Promise<void> {
  const newTodo = page.getByPlaceholder("What needs to be done?");
  await newTodo.fill(title);
  await newTodo.press("Enter");
}

test("clear-completed removes done todos and hides when none remain", async ({
  page,
}) => {
  await page.goto(targetUrl);
  await addTodo(page, "Completed one");
  await addTodo(page, "Completed two");
  await addTodo(page, "Active leftover");

  const rows = page.locator(".todo-list li");
  await rows
    .filter({ hasText: "Completed one" })
    .getByTestId("todo-item-toggle")
    .check();
  await rows
    .filter({ hasText: "Completed two" })
    .getByTestId("todo-item-toggle")
    .check();

  const master = page.getByTestId("toggle-all");
  const clearCompleted = page.getByRole("button", { name: "Clear completed" });
  await expect(clearCompleted).toBeVisible();
  await clearCompleted.click();

  await expect(page.getByTestId("todo-item-label")).toHaveText([
    "Active leftover",
  ]);
  await expect(master).not.toBeChecked();
  await expect(clearCompleted).toBeHidden();
});
