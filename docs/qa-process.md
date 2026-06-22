# QA Process Overview

## 1. Product Understanding

Before writing test cases or automation, I start by understanding:

- Main user roles
- Critical product workflows
- Business-critical actions
- High-risk modules
- Data dependencies
- Known weak points
- Responsive and browser requirements

The goal is to test the product as a real user would experience it, not only as isolated screens.

## 2. Workflow Mapping

Each major workflow is mapped into:

- Entry point
- Preconditions
- Main user actions
- Expected system response
- Success state
- Error states
- Edge cases
- Regression risk

## 3. Manual QA First

Manual QA is useful before automation because it reveals:

- Missing states
- Confusing UX
- Inconsistent copy
- Broken validation logic
- Visual/responsive issues
- Edge cases not covered in requirements

## 4. Test Documentation

I document test cases in a reusable format:

- Test case ID
- Feature/module
- Scenario
- Preconditions
- Steps
- Expected result
- Priority
- Type: sanity, regression, edge case, responsive, accessibility, API

## 5. Automation Candidate Selection

Not every test should be automated immediately. I prioritize:

- Critical user journeys
- Stable workflows
- High-frequency regression areas
- High-risk forms and state changes
- Flows where manual retesting is repetitive

## 6. Sanity vs Regression

Sanity tests answer:

> Does the most important functionality still work after this change?

Regression tests answer:

> Did this release break existing behaviour across the product?

## 7. Bug Reporting

A clear bug report should include:

- Title
- Environment
- Preconditions
- Steps to reproduce
- Actual result
- Expected result
- Severity / priority
- Evidence: screenshot, video, console error, network log
- Notes about frequency or affected browsers/devices

## 8. AI-Assisted QA

AI can speed up QA work by helping with:

- Test case generation
- Edge-case discovery
- Regression scenario planning
- Playwright script drafts
- Bug report cleanup
- Coverage review

AI output still needs manual review, product judgment, and validation against actual behaviour.
