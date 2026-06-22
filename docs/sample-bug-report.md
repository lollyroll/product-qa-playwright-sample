# Sample Bug Report

## Title

Completed filter shows active items after clearing completed tasks

## Environment

- Browser: Chrome
- Device: Desktop
- URL: https://demo.playwright.dev/todomvc
- Build: Sample public demo

## Preconditions

At least two todo items exist:
- One active item
- One completed item

## Steps to Reproduce

1. Open the application.
2. Add two todo items.
3. Mark one item as completed.
4. Open the Completed filter.
5. Click Clear completed.
6. Observe the visible list.

## Actual Result

The completed item is removed, but an active item remains visible while the Completed filter is still selected.

## Expected Result

After clearing completed items, the Completed filter should show an empty list.

## Severity

Medium

## Priority

Medium

## Evidence

Attach screenshot or Playwright trace/video if available.

## Notes

This kind of issue can create confusion because the filter state and visible task state no longer match user expectations.
