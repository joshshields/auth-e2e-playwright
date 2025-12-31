# Cursor Rules – Auth E2E Test Platform

This project is a focused QA Automation / SDET portfolio project.
Do NOT expand scope beyond what is explicitly requested.

## Primary Goal
Showcase:
- E2E testing with Playwright
- Authentication flow testing
- Test reliability (no flakiness)
- CI execution with GitHub Actions
- Debuggability (screenshots, videos, logs)
- Clear documentation of testing decisions

## Tech Constraints (Do Not Change)
- Framework: Vite + React
- E2E Framework: Playwright ONLY
- Auth state: localStorage token
- CI: GitHub Actions

## Strict Scope Rules
DO NOT:
- Add features not listed in the roadmap
- Add additional test frameworks
- Add backend complexity (databases, email, OAuth)
- Add UI polish or component libraries
- Add Docker/Kubernetes
- Add performance or security testing beyond auth behavior
- Refactor large sections of code unless explicitly requested

## Testing Rules (Critical)
- Use data-testid selectors
- No arbitrary sleep / timeout hacks
- Reset auth state between tests
- Prefer explicit waits and assertions
- Tests must be stable and repeatable

## Behavior Expectations
- Prefer clarity over abstraction
- Keep code readable and small
- Make incremental changes
- Avoid “enterprise” patterns
- If unsure, ask before adding complexity
