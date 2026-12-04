# TodoMVC Test Plan

## Objective

Check the core todo-list flows on the public Playwright TodoMVC demo: adding items, completing items, and handling blank input.

## Application under test

https://demo.playwright.dev/todomvc

## Scope

- Add a todo and confirm it appears
- Complete a todo and confirm the remaining-item count updates
- Submit blank or whitespace-only input and confirm no todo is created
- Run automated checks in Chromium, Firefox, and WebKit

## Out of scope

- User accounts or authentication
- Backend services and data persistence
- Performance and security testing

## Test cases

| ID       | Scenario                                                   | Priority | Status    |
| -------- | ---------------------------------------------------------- | -------- | --------- |
| TODO-001 | Add a todo, complete it, and verify the remaining count    | High     | Automated |
| TODO-002 | Submit whitespace-only input and verify no todo is created | Medium   | Automated |
| TODO-003 | Add multiple todos and verify each appears                 | Medium   | Automated |
| TODO-004 | Filter todos by All, Active, and Completed                 | Medium   | Automated |
| TODO-005 | Edit an existing todo and verify the updated text          | Low      | Automated |

## Risks and assumptions

- The demo site may change or become unavailable, which can affect test results.
- Each test should start with a clean browser context so test data does not carry over.
- Planned cases are not covered by automation yet.

## Execution

Run the TodoMVC tests in all configured browsers:

```bash
npx playwright test tests/todo.spec.ts
```

# TodoMVC edge-case review and automated check

“Valid” here means required by the [TodoMVC application specification](https://github.com/tastejs/todomvc/blob/master/app-spec.md). A valid test can still reveal a defect in a particular implementation.

## Suggested edge cases

| Edge case                                                  | Expected behavior                                                                       | Review                                                                |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Submit a new todo containing only spaces                   | Trim it, then do not create an item                                                     | Valid: explicitly required by the spec                                |
| Edit a todo to empty or spaces, then press Enter           | Delete that todo                                                                        | Valid: explicitly required by the spec                                |
| Edit a todo and press Escape                               | Exit edit mode and restore the original title                                           | Valid: explicitly required by the spec                                |
| Save an edit with Enter or by leaving the field            | Keep the trimmed title and exit edit mode                                               | Valid: explicitly required by the spec                                |
| Toggle the last active item, then toggle it back           | Keep the “mark all” checkbox synchronized with item state                               | Valid: explicitly required by the spec                                |
| Complete an item while the Active filter is selected       | Remove it from the visible Active list; keep it under Completed                         | Valid: explicitly required by the spec                                |
| Reload after adding/completing items or selecting a filter | Restore todo state and the active filter; do not restore edit mode                      | Valid: explicitly required by the spec                                |
| Clear completed items                                      | Remove completed items, reset the master checkbox, and hide the button when none remain | Valid: explicitly required by the spec                                |
| Reject duplicate titles or impose a maximum title length   | No defined expected result                                                              | Not a required TodoMVC behavior; test only if the product adds a rule |

The spec also calls out pluralization (`0 items`, `1 item`, `2 items`) and hiding the main area/footer when the list is empty; both are useful boundary assertions.

## Automated check

The Playwright tests default to the official React demo:

- `todomvc-whitespace.spec.js` checks that whitespace-only input creates no item. The browser replay passed.
- `todomvc-toggle-all.spec.js` checks that Mark all checks both items and unchecking it clears both. The browser replay passed.
- `todomvc-clear-completed.spec.js` checks that completed items are removed while an active item remains, the master checkbox stays unchecked, and Clear completed hides when there are no completed items. The browser replay passed.

The separate Escape case is also valid. On the same React demo, pressing Escape left the edit field active with the modified text. That is a spec mismatch worth reporting; it is not automated in this set.

## Run it

From this folder, install the dependency and browser once, then run the test:

```powershell
npm install
npx playwright install chromium
npm test
```
