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
| TODO-004 | Filter todos by All, Active, and Completed                 | Medium   | Planned   |
| TODO-005 | Edit an existing todo and verify the updated text          | Low      | Planned   |

## Risks and assumptions

- The demo site may change or become unavailable, which can affect test results.
- Each test should start with a clean browser context so test data does not carry over.
- Planned cases are not covered by automation yet.

## Execution

Run the TodoMVC tests in all configured browsers:

```bash
npx playwright test tests/todo.spec.ts
```
