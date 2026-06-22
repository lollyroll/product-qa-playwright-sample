# Test Plan — TodoMVC Sample

## Scope

This test plan covers a simple task management workflow:

- Add todo item
- Display active items
- Mark item as completed
- Filter active/completed/all items
- Clear completed items
- Edit existing item
- Delete item
- Validate empty input behaviour
- Responsive rendering smoke check

## Out of Scope

- Backend persistence
- Authentication
- Real user permissions
- API testing
- Performance testing
- Accessibility audit beyond basic visibility/keyboard assumptions

## Test Types

| Type | Purpose |
|---|---|
| Sanity | Fast verification of critical flows |
| Regression | Broader validation before release |
| Edge Case | Less common but important user behaviours |
| Responsive | Basic layout and usability checks across devices |

## Risks

| Risk | Why it matters |
|---|---|
| Todo item not saved | Core workflow failure |
| Filters show incorrect state | User loses trust in task status |
| Completed state not persisted during session | Confusing behaviour |
| Clear completed removes wrong items | Data loss |
| Edit/delete controls fail | User cannot correct mistakes |
| Mobile viewport issues | Product is harder to use on small screens |

## Sanity Pack

| ID | Scenario | Priority |
|---|---|---|
| SAN-001 | Add a new todo item | High |
| SAN-002 | Complete a todo item | High |
| SAN-003 | Filter active and completed items | High |

## Regression Pack

| ID | Scenario | Priority |
|---|---|---|
| REG-001 | Add multiple todo items | High |
| REG-002 | Complete one item and keep others active | High |
| REG-003 | Clear completed items | High |
| REG-004 | Edit an existing item | Medium |
| REG-005 | Delete an item | Medium |
| REG-006 | Empty input should not create a todo | Medium |
| REG-007 | Mobile viewport basic workflow | Medium |
