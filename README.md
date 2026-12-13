# Learning Playwright 4x

Hands-on Playwright examples in TypeScript, built step by step while learning the framework. Each file in [tests/](tests/) covers one concept.

## Setup

```bash
git clone https://github.com/PramodDutta/LearningPlaywright4x.git
cd LearningPlaywright4x
npm install
npx playwright install
```

## Project Structure

```
LearningPlaywright4x/
├── tests/
│   ├── 01_example.spec.ts        # First Playwright Test: title assertion
│   ├── 02_multiple_context.ts    # Multiple browser contexts (multi-user)
│   ├── 03_normal_pw.ts           # Library mode: Browser -> Context -> Page
│   └── 04_tta-verify.spec.ts     # Open a live site with the test runner
├── utils/
│   └── CustomReporter.ts         # TTA-style HTML report generator
├── playwright.config.ts          # Test runner config (Chromium project)
├── .github/workflows/playwright.yml  # CI: runs tests on push / PR
└── package.json
```

## Core Concept: Browser -> Context -> Page

```
Browser            (one launched Chromium / Firefox / WebKit process)
 └── BrowserContext  (an isolated, incognito-like session: own cookies, storage, cache)
      └── Page         (a single tab inside that context)
```

- **Browser**: expensive to start, so launch once and reuse.
- **BrowserContext**: cheap and fully isolated. Use one per user or per test.
- **Page**: the tab you drive (`goto`, `click`, `fill`, ...).

When you use `@playwright/test`, the runner creates the browser, a fresh context, and a page for every test and hands you the `page` fixture. In library mode (plain `playwright`) you create and close all three yourself.

---

## Examples

### 01. First test with the Playwright Test runner

File: [tests/01_example.spec.ts](tests/01_example.spec.ts)

```ts
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  // Browser, Context -> page
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

What you learn:
- `test()` defines a test, `expect()` makes assertions.
- `{ page }` is a built-in fixture: a ready page in a fresh context.
- `toHaveTitle()` is a web-first assertion, it auto-retries until the title matches or the timeout is hit.

Run it:
```bash
npx playwright test tests/01_example.spec.ts
```

### 02. Multiple browser contexts (two users, one browser)

File: [tests/02_multiple_context.ts](tests/02_multiple_context.ts)

```ts
import { chromium } from "playwright";

async function multiUserTest() {
    let browser = await chromium.launch({ headless: false });

    // Admin
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.vwo.com/login");

    // Viewer
    let viewerContext = await browser.newContext();
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto("https://app.vwo.com/login");

    await adminContext.close();
    await viewerContext.close();
    await browser.close();
}
multiUserTest();
```

What you learn:
- One browser can host many contexts, each with its own cookies and storage.
- Ideal for multi-role scenarios (admin + viewer, buyer + seller, chat between two users) without launching two browsers.
- `headless: false` opens a visible browser window.

Run it:
```bash
npx tsx tests/02_multiple_context.ts
```

### 03. Plain Playwright library (manual lifecycle)

File: [tests/03_normal_pw.ts](tests/03_normal_pw.ts)

```ts
import { chromium, Browser, BrowserContext, Page } from "playwright";

async function run() {
    let browser: Browser = await chromium.launch({ headless: false });
    let context: BrowserContext = await browser.newContext();
    let page = await context.newPage();

    await page.goto("https://example.com");
    console.log("Title:", await page.title());

    // Cleanup, reverse order
    await page.close();
    await context.close();
    await browser.close();
}

run();
// Output -> Title: Example Domain
```

What you learn:
- Using Playwright as a library, without the test runner.
- The types `Browser`, `BrowserContext`, `Page`.
- Clean up in reverse order: page, then context, then browser.

Run it:
```bash
npx tsx tests/03_normal_pw.ts
```

### 04. Verify a live site (The Testing Academy)

File: [tests/04_tta-verify.spec.ts](tests/04_tta-verify.spec.ts)

```ts
import { test, expect } from '@playwright/test'

test('Verify the TheTestingAcademy works', async ({ page }) => {
    await page.goto("https://sdet.live");
});
```

What you learn:
- The smallest possible test: navigate and pass if the page loads.
- Next step: add assertions such as `await expect(page).toHaveTitle(/.../)`.

Run it:
```bash
npx playwright test tests/04_tta-verify.spec.ts
```

---

## Test Runner vs Library Mode

| | `@playwright/test` (01, 04) | `playwright` library (02, 03) |
|---|---|---|
| File naming | `*.spec.ts` | any `.ts` |
| Browser / context / page | created for you (fixtures) | you create and close them |
| Assertions | built-in `expect` with auto-retry | none, add your own |
| Reports, retries, parallel | yes | no |
| Run with | `npx playwright test` | `npx tsx <file>` |

## Configuration Highlights

From [playwright.config.ts](playwright.config.ts):

- `testDir: './tests'`: where tests live.
- `fullyParallel: true`: tests run in parallel.
- `retries`: 2 on CI, 0 locally.
- `reporter`: keeps Allure and the TTA-style custom HTML reporter enabled.
- `utils/CustomReporter.ts`: generates a timestamped HTML report under `tta-report/`; `tta-report/index.html` redirects to the latest report.
- The upstream AI RCA integration is not included. Failed-test AI verdicts are skipped; flaky comparisons use local run snapshots under `reports/runs/`.
- `trace: 'on-first-retry'`: records a trace when a test is retried.
- `projects`: Chromium enabled (Firefox, WebKit, mobile configs are commented out).

## Custom HTML Report

The configured reporters run together: Allure results are written to `allure-results/`, and the custom TTA report is generated at the end of each Playwright test run. Open `tta-report/index.html` in a browser to view the latest report. The report includes run statistics, test details, screenshots, and videos when available.

Run a single test and generate the report:

```bash
npx playwright test tests/01_Playwright_Basic/01_example.spec.ts
```

## Useful Commands

```bash
npx playwright test                  # run all spec files
npx playwright test --headed         # run with a visible browser
npx playwright test --ui             # interactive UI mode
npx playwright test --debug          # step through with the inspector
npx playwright test tests/01_Playwright_Basic/01_example.spec.ts  # run a smoke test
npx playwright codegen https://sdet.live   # record actions into code
```

## CI

[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs the suite on every push and pull request to `main` / `master` and uploads the custom HTML report and Allure results as build artifacts.