# Learning Playwright 4x

Hands-on Playwright examples and UI tests in TypeScript. The project progresses from basic browser and context management through test annotations, code generation, navigation, locators, session storage, and custom reporting. Dated task suites exercise real practice sites, including a BrowserStack demo purchase flow. Playwright test runs produce a TTA HTML report and Allure results.

## Setup

```bash
git clone https://github.com/varshapatil29/LearningPlaywright4x.git
cd LearningPlaywright4x
npm ci
npx playwright install chromium
```

There are no `npm` scripts defined in `package.json`; use the `npx` commands below.

## Project Structure

```
LearningPlaywright4x/
├── tests/
│   ├── 01_Playwright_Basic/
│   │   ├── 01_example.spec.ts
│   │   ├── 02_multiple_context.ts
│   │   ├── 03_normal_pw.ts
│   │   └── 04_tta-verify.spec.ts
│   ├── 02_Test_Annotations/
│   │   ├── 06_TTA_Annotations.spec.ts
│   │   └── 07_TTA_Describe.spec.ts
│   ├── 03_Playwright_Codegen/
│   │   └── 05_TTA_Cart_Codegen.spec.ts
│   ├── 04_BCP_Browser_BrowserContext_Page/
│   │   ├── 08_BCP_Example.spec.ts
│   │   └── 09_TC_TTA_Cart_FullHD_iPhone.spec.ts
│   ├── 05_Locator_Commands/
│   │   ├── 10_TC_Navigation.spec.ts
│   │   ├── 11_Project_VWO.spec.ts
│   │   └── 12_Project2_VWO_Freetrial.spec.ts
│   ├── 06_Playwright_Locators/
│       ├── 13_PW_Locators_Wingify.spec.ts
│       ├── 14_PW_Locators_CURA.spec.ts
│       └── 15_TTA_Cart_Login.spec.ts
│   ├── 07_Session_Storage/
│   │   ├── 16_TestWingifyDashboard.spec.ts
│   │   └── SessionStorage.ts
│   ├── 08_CustomReporter/
│   │   └── 17_TTACart_CustomReporter.spec.ts
│   ├── 09_Multiple_Element_Filter/
│   │   ├── 18_ME.spec.ts
│   │   ├── 19_ME_Footer.spec.ts
│   │   └── 20_ME_Filter.spec.ts
│   ├── 10_Webtables/
│   │   ├── 21_WT.spec.ts
│   │   ├── 22_WT_PW_Filter.spec.ts
│   │   ├── 23_WT.spec.ts
│   │   ├── 24_WT_Checkbox.spec.ts
│   │   ├── 25_WT_Pagination.spec.ts
│   │   └── 26_WT_Pagination.spec.ts
│   ├── 11_Web_Select_DropDown/
│   │   ├── 27_DropDown.spec.ts
│   │   ├── 28_L1_DropDown.spec.ts
│   │   └── 28_L2_DropDown.spec.ts
│   ├── 12_iframe_Windows/
│   │   ├── 29_iframe.spec.ts
│   │   ├── 30_FrameSet.spec.ts
│   │   ├── 31_Nestsed_Frame.spec.ts
│   │   └── 32_Windows.spec.ts
│   ├── 13_JS_Alerts/
│   │   ├── 33_Simple_Alert.spec.ts
│   │   ├── 34_Confirmation_Alert.spec.ts
│   │   └── 35_Prompt.Alert.spec.ts
│   ├── 14_SVG/
│   │   ├── 36_SVG_Basic.spec.ts
│   │   ├── 37_SVG_Advance.spec.ts
│   │   ├── 38_SVG_Advance.spec.ts
│   │   ├── 39_SVG_Map_Advance.spec.ts
│   │   └── 40_SVG_Optimized_Map_Advance.spec.ts
│   ├── 15_Shadow_DOM/
│   │   └── 41_Shadow_DOM.spec.ts
│   └── Task/
│       ├── 02_Dec_26/
│       ├── 04_Dec_26/
│       ├── 07_Dec_26/
│       ├── 09_Dec_26/Login_SalesForce.spec.ts
│       ├── 11_Dec_26/BrowserStackDemo.spec.ts
│       ├── 14_Dec_26/
│       │   ├── Task1.spec.ts
│       │   └── Task2.spec.ts
│       └── 16_Dec_26/OrangeHRM.spec.ts
├── utils/
│   └── CustomReporter.ts             # Generates the TTA HTML report
├── playwright.config.ts              # Chromium test runner configuration
├── package.json                      # Project dependencies
├── .github/workflows/playwright.yml  # Tests on push / pull request
└── tsconfig.json
```

### Overall test suite

| Area | Coverage |
|---|---|
| `01_Playwright_Basic` | Basic tests, browser contexts, pages, and using Playwright as a library |
| `02_Test_Annotations` | Test annotations and grouping with `test.describe()` |
| `03_Playwright_Codegen` | Code-generated cart login example |
| `04_BCP_Browser_BrowserContext_Page` | Browser, context, page, viewport, locale, and device settings |
| `05_Locator_Commands` and `06_Playwright_Locators` | Navigation and locator strategies across practice forms |
| `07_Session_Storage` | Saving and reusing authenticated browser storage state |
| `08_CustomReporter` | Named test steps and per-step screenshots in the custom TTA report |
| `09_Multiple_Element_Filter` | Filtering link locators and reading footer links |
| `10_Webtables` | Reading table data, selecting rows, and finding employee records across paginated tables |
| `11_Web_Select_DropDown` | Selecting options in native, searchable, multi-select, and async dropdowns |
| `12_iframe_Windows` | Working with single, multiple, and nested frames, and switching between windows |
| `13_JS_Alerts` | Accepting JavaScript alerts, confirmation dialogs, and prompts |
| `14_SVG` | Interacting with SVG shapes, charts, and map elements |
| `15_Shadow_DOM` | Locating and interacting with elements inside nested shadow roots |
| `Task` | Dated practice tasks, including Salesforce checks, the BrowserStack demo purchase flow, webtable exercises, and OrangeHRM employee management |

## How browsers, contexts, and pages fit together

Lesson 02 launches Chromium once and opens the same login URL in two isolated browser contexts. Each call to `browser.newContext()` creates a separate session and cookie store. [See the two-user example.](tests/01_Playwright_Basic/02_multiple_context.ts)

With `@playwright/test`, each worker reuses a **browser**. Each test that requests the **page** fixture gets a fresh **context** and a tab to drive with actions such as `goto()` and `click()`. In library mode, your script manages that lifecycle.

---

## Examples

### 01. First test with the Playwright Test runner

File: [tests/01_Playwright_Basic/01_example.spec.ts](tests/01_Playwright_Basic/01_example.spec.ts)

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
npx playwright test tests/01_Playwright_Basic/01_example.spec.ts
```

### 02. Multiple browser contexts (two users, one browser)

File: [tests/01_Playwright_Basic/02_multiple_context.ts](tests/01_Playwright_Basic/02_multiple_context.ts)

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
npx tsx tests/01_Playwright_Basic/02_multiple_context.ts
```

### 03. Plain Playwright library (manual lifecycle)

File: [tests/01_Playwright_Basic/03_normal_pw.ts](tests/01_Playwright_Basic/03_normal_pw.ts)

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
npx tsx tests/01_Playwright_Basic/03_normal_pw.ts
```

### 04. Verify a live site (The Testing Academy)

File: [tests/01_Playwright_Basic/04_tta-verify.spec.ts](tests/01_Playwright_Basic/04_tta-verify.spec.ts)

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
npx playwright test tests/01_Playwright_Basic/04_tta-verify.spec.ts
```

---

### 05. Generate a cart login test

File: [05_TTA_Cart_Codegen.spec.ts](tests/03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts)

Codegen turns your interactions with the cart into Playwright actions. In this test, `fill()` enters the credentials and `click()` submits the form. The green check shows why a rejected login can pass the test. The `toContainText()` assertion retries until the error element contains the expected message or the assertion times out.

```bash
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
npx playwright test tests/03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts
```

### 06-07. Annotations and grouped tests

Files: [06_TTA_Annotations.spec.ts](tests/02_Test_Annotations/06_TTA_Annotations.spec.ts) and [07_TTA_Describe.spec.ts](tests/02_Test_Annotations/07_TTA_Describe.spec.ts).

- `test.skip()` skips a test; `test.fixme()` marks work that still needs fixing.
- `test.fail()` marks an expected failure. The lesson deliberately compares `90` with `100` to demonstrate it.
- `test.slow()` increases the test's timeout.
- `test.describe()` groups related scenarios.
- `test.only()` focuses a test during local development. The example is commented out because CI rejects focused tests through `forbidOnly`.

```bash
npx playwright test tests/02_Test_Annotations/
```

### 08-09. Browser, context, and page settings

Files: [08_BCP_Example.spec.ts](tests/04_BCP_Browser_BrowserContext_Page/08_BCP_Example.spec.ts) and [09_TC_TTA_Cart_FullHD_iPhone.spec.ts](tests/04_BCP_Browser_BrowserContext_Page/09_TC_TTA_Cart_FullHD_iPhone.spec.ts).

The two tests in lesson 09 both call `page.goto()` with the VWO login URL. The desktop test sets a 1920 × 1080 viewport, French locale, and Paris timezone and geolocation. The mobile test sets a 375 × 667 viewport, enables touch, and supplies an iPhone user agent. Both run in Chromium and set these options on `browser.newContext()` before opening the page.

Lesson 08 shows the manual setup and cleanup in a standalone function. Lesson 09 registers the runnable tests and closes each context after navigation.

```bash
npx playwright test tests/04_BCP_Browser_BrowserContext_Page/09_TC_TTA_Cart_FullHD_iPhone.spec.ts
```

### 10. Navigation options

File: [10_TC_Navigation.spec.ts](tests/05_Locator_Commands/10_TC_Navigation.spec.ts)

This lesson calls `page.goto()` with a 4.5-second timeout, `waitUntil: 'load'`, and a `referer` header. It opens the TTA multiple-element filter practice page.

```bash
npx playwright test tests/05_Locator_Commands/10_TC_Navigation.spec.ts
```

### 11–15. Form and login locators

| Lesson | What the example does |
|---|---|
| [11. Wingify login](tests/05_Locator_Commands/11_Project_VWO.spec.ts) | Uses CSS IDs to submit invalid credentials and print the sign-in error. |
| [12. Wingify free trial](tests/05_Locator_Commands/12_Project2_VWO_Freetrial.spec.ts) | Enters an invalid email and uses XPath `contains()` to find and check the validation message. |
| [13. Wingify textboxes](tests/06_Playwright_Locators/13_PW_Locators_Wingify.spec.ts) | Finds the email and password fields by role and accessible name, then fills them. |
| [14. CURA appointment](tests/06_Playwright_Locators/14_PW_Locators_CURA.spec.ts) | Signs in using labeled fields and checks that the appointment heading appears. |
| [15. TTA Cart locked-out user](tests/06_Playwright_Locators/15_TTA_Cart_Login.spec.ts) | Finds the username by placeholder, submits the login form, and checks the exact text of the lockout alert. |

### Salesforce login checks

[Login_SalesForce.spec.ts](tests/Task/09_Dec_26/Login_SalesForce.spec.ts) contains 15 UI checks for the public Salesforce login page, including its heading, logo, username field, login button, links, and username input behavior. The invalid-username test submits a deliberately fake address; it does not use a Salesforce account.

```bash
npx playwright test tests/Task/09_Dec_26/Login_SalesForce.spec.ts --project=chromium
```

### BrowserStack demo purchase flow

[BrowserStackDemo.spec.ts](tests/Task/11_Dec_26/BrowserStackDemo.spec.ts) covers the demo storefront end to end: sign in with the site's demo account, add an iPhone 12 to the cart, open checkout, submit shipping details, and verify the confirmation and order item. The flow is split into named `test.step()` sections and its screenshots are saved under `ScreenshotsBS/`.

```bash
npx playwright test tests/Task/11_Dec_26/BrowserStackDemo.spec.ts --project=chromium
```

The BrowserStack flow captures these screenshots:

![BrowserStack demo after login](ScreenshotsBS/01_LoggedIn_Successfully.png)
![BrowserStack demo with product in cart](ScreenshotsBS/02_Product_Added_to_Cart.png)
![BrowserStack demo order confirmation](ScreenshotsBS/03_Order_Placed_successfully.png)

### Webtable exercises

The webtable examples demonstrate reading table rows and cells, selecting a row checkbox, and finding employee records across pages. [Task1.spec.ts](tests/Task/14_Dec_26/Task1.spec.ts) locates the employee table by its accessible name, verifies the Kabir Khan row exists, checks the employee's checkbox, and logs the employee details. Those `console.log()` messages appear in the TTA report under **Test Logs** after expanding the test details.

Run the employee-table test directly:

```bash
npx playwright test tests/Task/14_Dec_26/Task1.spec.ts --project=chromium
```

The newer webtable examples are in [tests/10_Webtables/](tests/10_Webtables/). The pagination examples search for named employee rows and read their email and country.

```bash
npx playwright test tests/10_Webtables/ --project=chromium
```

### Dropdown exercises

The dropdown examples in [tests/11_Web_Select_DropDown/](tests/11_Web_Select_DropDown/) cover a native HTML select, searchable language and experience selectors, and single, multi, creatable, and asynchronous select boxes.

```bash
npx playwright test tests/11_Web_Select_DropDown/ --project=chromium
```

### Iframes, windows, JavaScript dialogs, SVG, and Shadow DOM

The newer lessons cover iframe and nested-frame locators, popup windows, JavaScript alert/confirm/prompt handling, SVG shapes and maps, and nested Shadow DOM elements.

```bash
npx playwright test tests/12_iframe_Windows/ --project=chromium
npx playwright test tests/13_JS_Alerts/ --project=chromium
npx playwright test tests/14_SVG/ --project=chromium
npx playwright test tests/15_Shadow_DOM/ --project=chromium
```

### OrangeHRM employee lifecycle

[OrangeHRM.spec.ts](tests/Task/16_Dec_26/OrangeHRM.spec.ts) signs in to the public OrangeHRM demo, creates an employee with a unique last name, searches for and verifies the employee, then deletes the test employee and checks the success message.

```bash
npx playwright test tests/Task/16_Dec_26/OrangeHRM.spec.ts --project=chromium
```

### Session storage exercise

The Wingify session-storage example uses a local `.env` file with `VWO_USER` and `VWO_PASS` to create `user-session.json`. Keep the credentials and generated session state local; both files are ignored by Git. Create `.env` in the repository root with your own credentials, then create the state and run the test:

```bash
VWO_USER=your-email
VWO_PASS=your-password
```

```bash
npx tsx tests/07_Session_Storage/SessionStorage.ts
npx playwright test tests/07_Session_Storage/16_TestWingifyDashboard.spec.ts --project=chromium --headed
```

The dashboard test currently calls `page.pause()`, so resume it from the Playwright Inspector when running headed.

## Run a test and open its report

From the repository root, run an individual spec in Chromium. For example:

```bash
npx playwright test tests/Task/11_Dec_26/BrowserStackDemo.spec.ts --project=chromium
```

The configured reporters write Allure results to `allure-results/` and the TTA custom HTML report to `tta-report/`. Open `tta-report/index.html` to view the latest run; timestamped reports and run history are also available there. The custom report displays test steps, status, logs, and available screenshot/video attachments.

```powershell
Invoke-Item .\tta-report\index.html
```

The same run writes Allure results to `allure-results/`. To view them with the bundled Allure CLI, run the following command with Java available on your path.

```bash
npx allure serve allure-results
```

## Test Runner vs Library Mode

| | `@playwright/test` | Playwright library |
|---|---|---|
| Examples | Runnable `*.spec.ts` files under `tests/` | `02_multiple_context.ts`, `03_normal_pw.ts`, and `08_BCP_Example.spec.ts` |
| Browser / context / page | Provided by test fixtures | Created and closed by the script |
| Run with | `npx playwright test` | `npx tsx <file>` |

## Configuration Highlights

From [playwright.config.ts](playwright.config.ts):

- `testDir: './tests'`: where tests live.
- `fullyParallel: true`: tests run in parallel.
- `forbidOnly: !!process.env.CI`: CI rejects accidental `test.only()` calls.
- `retries`: 2 on CI, 0 locally.
- Normal runs use Allure and the TTA HTML reporter. Discovery with `--list` prints test names to the terminal.
- Runs use a visible Chromium browser with a 1920 × 1080 viewport. The default page fixture captures screenshots and video, and collects a trace on the first retry. Individual tests can override these settings.
- `projects`: Chromium is enabled; Firefox, WebKit, mobile, and branded-browser configurations are commented out.

## Useful Commands

```bash
npx playwright test                  # run all spec files
npx playwright test --list           # list discovered tests
npx playwright test --headed         # run with a visible browser
npx playwright test --ui             # interactive UI mode
npx playwright test --debug          # step through with the inspector
npx playwright test tests/Task/09_Dec_26/Login_SalesForce.spec.ts --project=chromium
npx playwright test tests/Task/11_Dec_26/BrowserStackDemo.spec.ts --project=chromium
npx playwright test tests/Task/14_Dec_26/Task1.spec.ts --project=chromium
npx playwright codegen https://sdet.live   # record actions into code
```

## CI

GitHub Actions runs `npx playwright test` on pushes and pull requests to `main` or `master`. Download the `playwright-reports` artifact from the workflow run for the TTA HTML report and Allure results. [View the workflow.](.github/workflows/playwright.yml)

The browser examples visit public practice sites and require internet access. The session-storage lesson requires local Wingify credentials and generated state; its `page.pause()` is interactive and should be resumed in headed mode. The annotation lesson includes an expected failure to demonstrate `test.fail()`. Playwright treats it as an expected outcome; the TTA report may still show the assertion under **Failed**.