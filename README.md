# Auth E2E Test Suite (Playwright + CI)

A comprehensive end-to-end testing demonstration project showcasing authentication flow testing with Playwright and continuous integration via GitHub Actions. This project demonstrates QA Automation / SDET capabilities through reliable, maintainable test practices.

## Features

The test suite covers five core authentication scenarios:

- **Unauthenticated Redirect**: Protected routes redirect to login when accessed without authentication
- **Successful Login**: Valid credentials authenticate and redirect to the dashboard
- **Invalid Credentials**: Invalid login attempts display appropriate error messages
- **Session Persistence**: Authentication state persists across page refreshes
- **Logout Flow**: Logout clears session and prevents access to protected routes

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **E2E Testing**: Playwright
- **CI/CD**: GitHub Actions
- **Language**: TypeScript

## Local Setup

1. Navigate to the app directory:
   ```bash
   cd app
   ```

2. Install dependencies:
   ```bash
   npm ci
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install --with-deps
   ```
   > Note: On macOS, `--with-deps` may not be necessary.

4. Run the test suite:
   ```bash
   npx playwright test
   ```

5. View the test report:
   ```bash
   npx playwright show-report
   ```

## CI/CD

This repository includes a GitHub Actions workflow (`.github/workflows/e2e.yml`) that automatically runs the E2E test suite on every push and pull request to the main branch.

**Workflow includes:**
- Node.js 20 setup with npm caching
- Dependency installation (`npm ci`)
- Playwright browser installation
- Test execution
- Artifact uploads (test reports and results) with 30-day retention

Test artifacts (screenshots, videos, traces) are automatically uploaded on test failures for debugging.

## Repository Structure

```
.
├── .github/
│   └── workflows/
│       └── e2e.yml          # GitHub Actions CI workflow
├── app/                     # Main application and tests
│   ├── e2e/                 # Playwright E2E tests
│   ├── src/                 # React application source
│   ├── playwright.config.ts # Playwright configuration
│   └── package.json         # Dependencies and scripts
└── README.md                # This file
```

