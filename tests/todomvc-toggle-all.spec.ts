import { expect, test, type Page } from "@playwright/test";

const targetUrl = "https://todomvc.com/examples/react/dist/";

async function addTodo(page: Page, title: string): Promise<void> {
  const newTodo = page.getByPlaceholder("What needs to be done?");
  await newTodo.fill(title);
  await newTodo.press("Enter");
}

test("mark-all checks and unchecks every todo", async ({ page }) => {
  await page.goto(targetUrl);
  await addTodo(page, "Toggle case one");
  await addTodo(page, "Toggle case two");

  const master = page.getByTestId("toggle-all");
  const todoCheckboxes = page.getByTestId("todo-item-toggle");
  await expect(todoCheckboxes).toHaveCount(2);

  await master.check();
  await expect(master).toBeChecked();
  await expect(todoCheckboxes.nth(0)).toBeChecked();
  await expect(todoCheckboxes.nth(1)).toBeChecked();

  await master.uncheck();
  await expect(master).not.toBeChecked();
  await expect(todoCheckboxes.nth(0)).not.toBeChecked();
  await expect(todoCheckboxes.nth(1)).not.toBeChecked();
});
