# Feature Roadmap: Auth E2E Test Platform

## Project Overview
Build a production-style authentication demo application with comprehensive E2E test coverage, demonstrating QA Automation / SDET capabilities through reliable testing practices and CI/CD integration.

**Framework: Vite + React (fixed decision; do not switch)**  
**E2E Framework: Playwright (only framework; no Cypress/Selenium)**

---

## Out of Scope (Do Not Build)

- Real email delivery
- Real database / user persistence
- OAuth / SSO
- Rate limiting / CAPTCHA
- UI polish / component libraries
- Docker/Kubernetes
- Performance testing
- Security scanning beyond verifying auth behaviors
- Analytics dashboards / metrics

---

## Phase 1: Foundation - Web Application Setup

### Step 1.1: Project Scaffolding
- Initialize Vite + React project structure
- Set up build tooling and development environment
- Configure package management and dependencies
- Establish project directory structure

### Step 1.2: Core Application Pages
- **Login Page** (`/login`)
  - Email and password input fields
  - Submit button
  - Error message display area
- **Dashboard Page** (`/dashboard`)
  - Protected route requiring authentication
  - User state display
  - Logout button
- **Forgot Password Page** (`/forgot-password`)
  - Email input for reset request
  - Submit functionality
- **Reset Password Page** (`/reset-password`)
  - New password input fields
  - Token validation (simulated)
  - Submit functionality

### Step 1.3: Authentication Logic Implementation
- Session management: localStorage token (fixed choice; keep simple)
- Protected route middleware/guards
- Redirect logic for unauthenticated users
- Login/logout state management
- Password reset flow (simulated, no real email)

### Step 1.4: Test Selector Infrastructure
- Add `data-testid` attributes to all interactive elements
- Ensure stable, semantic selectors for test reliability
- Document selector strategy

**Checkpoint:** `phase-1: auth demo scaffolding`

---

## Phase 2: Testing Infrastructure

### Step 2.1: Playwright Setup
- Install and configure Playwright
- Set up test project structure
- Configure test environment (base URL, timeouts, etc.)
- Create test utilities and helpers

### Step 2.2: Test Data Strategy
- Define exactly one valid user credential for tests
- Define deterministic invalid credential behavior
- Define deterministic reset token behavior
- Ensure tests are isolated and can run in any order

### Step 2.3: Core Test Scenarios
- **Unauthenticated Redirect Test**
  - Navigate to `/dashboard` without auth
  - Verify redirect to `/login`
- **Successful Login Test**
  - Enter valid credentials
  - Verify redirect to `/dashboard`
  - Verify user state is displayed
- **Invalid Login Test**
  - Enter invalid credentials
  - Verify error message display
  - Verify user remains on `/login`
- **Session Persistence Test**
  - Login successfully
  - Refresh page
  - Verify still authenticated and on `/dashboard`
- **Logout Test**
  - Login successfully
  - Click logout
  - Verify redirect to `/login`
  - Verify `/dashboard` is inaccessible

### Step 2.4: Debuggability Features
- Configure screenshot capture on failure
- Set up video recording for test runs
- Implement detailed logging
- Add test artifacts collection

### Step 2.5: Test Reliability & Best Practices
- Implement state reset between tests (clear storage/cookies)
- Remove all `sleep()` calls, use proper wait strategies
- Use stable selectors exclusively
- Add proper error handling and assertions
- Ensure tests pass consistently locally

**Checkpoint:** `phase-2: playwright tests + reliability`

---

## Phase 3: CI/CD Integration

### Step 3.1: GitHub Actions Workflow
- Create workflow file for automated testing
- Configure dependency installation
- Set up application build process
- Configure application startup for test environment
- CI strategy: use npm run preview + Playwright webServer config to start/stop automatically.

### Step 3.2: Test Execution in CI
- Run E2E test suite on every push/PR
- Handle test environment setup and teardown
- Configure proper timeouts
- **Retries: 0 by default. If retries are added, document why and keep minimal; do not use retries to hide flakiness.**

### Step 3.3: Artifact Management
- Upload screenshots on test failure
- Upload test videos
- Upload test logs and reports
- Configure artifact retention policies

**Checkpoint:** `phase-3: ci workflow + artifacts`

---

## Phase 4: Documentation & Polish

### Step 4.1: Technical Documentation
- Create comprehensive README.md
  - Project overview and goals
  - Setup instructions
  - Running tests locally
  - CI/CD information
- Document test strategy and approach
- Explain selector strategy and reliability practices

### Step 4.2: Deep Dive Documentation Page
- Create internal documentation page (or expand README)
  - What flows are tested and why
  - Why authentication testing matters
  - How tests were made stable (selectors, state reset, no sleeps)
  - Links to key files
  - Reference notable commits showing debugging/fixes

### Step 4.3: Code Formatting & Cleanup
- Formatting + small cleanup only (no refactors unless required for tests/CI)
- Ensure consistent code style and formatting
- Add inline comments where necessary
- Organize commits logically (not massive AI-generated dumps)
- **Avoid large refactors; prioritize stable tests and CI.**

**Checkpoint:** `phase-4: docs + deep dive`

---

## Phase 5: Final Validation

### Step 5.1: Local Testing Verification
- Run full test suite multiple times to ensure consistency
- Verify all tests pass reliably
- Test on different environments if possible

### Step 5.2: CI Validation
- Verify GitHub Actions runs successfully
- Test artifact upload on intentional failure
- Ensure PR workflow functions correctly

### Step 5.3: Documentation Review
- Ensure README is clear and complete
- Verify all links work
- Confirm documentation accurately reflects implementation

---

## Success Criteria

✅ **Code Quality**: Clean, organized, production-style code  
✅ **Working Product**: Application runs and functions correctly  
✅ **Test Coverage**: All core auth flows are tested  
✅ **Test Reliability**: Tests pass consistently without flakiness  
✅ **CI Integration**: Automated testing on every PR  
✅ **Debuggability**: Artifacts available on failure  
✅ **Documentation**: Clear, comprehensive, and professional  

---

## Notes

- Focus on quality over quantity
- Each phase should be completed and committed separately
- Maintain clean git history with logical, incremental commits
- Prioritize test reliability and debuggability
- Keep UI simple - functionality over aesthetics
