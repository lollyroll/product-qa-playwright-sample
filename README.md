# QA Automation Sample — Playwright Test Suite

This repository is a compact QA automation sample created to demonstrate a structured approach to web application testing.

It includes:

- Playwright end-to-end tests
- Sanity and regression test packs
- Cross-browser and mobile viewport coverage
- GitHub Actions CI workflow
- QA process documentation
- Test plan and test case examples
- Sample bug report format

## Demo Application

The test target is the public Playwright TodoMVC demo:

`https://demo.playwright.dev/todomvc`

This keeps the repository safe to share publicly while still showing realistic test structure, selectors, assertions, edge cases, and release-oriented test packs.

## Tech Stack

- Playwright
- TypeScript
- GitHub Actions

## Test Packs

### Sanity pack

Fast checks for critical functionality. These tests are suitable before or after a small deployment.

Run:

```bash
npm run test:sanity
```

### Regression pack

Broader coverage of key workflows and edge cases. These tests are suitable before release.

Run:

```bash
npm run test:regression
```

### Full suite

```bash
npm test
```

## Setup

```bash
npm install
npx playwright install
npm test
```

Playwright's official installer can initialize a TypeScript project, install browsers, and optionally add GitHub Actions. This repository keeps the structure explicit so it is easier to review.

## QA Approach Demonstrated

The repository is intentionally small, but the structure mirrors how I would approach a larger product:

1. Understand core product workflows.
2. Split checks into sanity and regression packs.
3. Document expected behavior and edge cases.
4. Prioritize high-value user journeys for automation.
5. Keep tests readable and maintainable.
6. Use CI to provide fast release confidence.
7. Use AI tools to accelerate test case generation, edge-case analysis, and script drafting, while manually reviewing the final logic.

## Notes

This is a sample repository, not a production framework. For a real product, the next steps would include authentication helpers, API setup/teardown, test data management, environment-specific configuration, accessibility checks, and reporting integration.
