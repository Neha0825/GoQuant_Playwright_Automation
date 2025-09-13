# GoQuant Playwright Automation Buggy Cars Rating

End-to-end UI tests for **https://buggy.justtestit.org** using **Playwright (JavaScript)**.  
Covers registration, login/logout, profile update, voting & comments, overall ratings, pagination, responsive checks, and known bug capture with screenshots.

---

## Prerequisites

- **Node.js** 18+ (check with `node -v`)
- **npm** 9+ (check with `npm -v`)
- A terminal (PowerShell / cmd / bash)

---

## Install

```bash
# In the project root
npm install
# (optional) install Playwright browsers if you haven’t yet:
npx playwright install
```

---

##  Project Structure

```
GoQuant_Playwright_Automation/
├─ tests/
│  ├─ UserRegistration.spec.js        # TC_01
│  ├─ Login-Logout.spec.js            # TC_02 (+ negative login)
│  ├─ Vote.Verify.spec.js             # TC_03 / TC_04 (read/verify)
│  ├─ UI-Break.spec.js                # TC_05 (long comment + screenshot)
│  ├─ Profile.Info.spec.js            # TC_06 (additional info save)
│  ├─ Logout-AdditionalInfo.spec.js   # TC_07 (bug capture after logout)
│             
├─ pages/                              
│  ├─ LoginPage.js
│  └─ ProfilePage.js
├─ utils/
│  └─ testData.js                     # USERNAME, PASSWORD, etc.
├─ global-setup.js                    # Reuse logged-in state (storageState.json)
├─ playwright.config.js               # Projects, baseURL, reporting, etc.
├─ screenshots/                       # Custom evidence (created at runtime)
├─ playwright-report/                 # HTML report (created at runtime)
└─ test-results/                      # Raw artifacts (created at runtime)
```


## Configuration (important bits)

`playwright.config.js` should include at least:

```js
// playwright.config.js 
export default {
  testDir: './tests',
  reporter: 'html',
  use: {
    baseURL: 'https://buggy.justtestit.org',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    // storageState: 'storageState.json', // uncomment if using global-setup
  },
  // globalSetup: './global-setup.js',   // uncomment if you want pre-login
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
    // Mobile (uncomment if you want)
    // { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
    // { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
  ],
};
```

If you want **one-time login** reused by all tests, enable:

```js
// In playwright.config.js
globalSetup: './global-setup.js',
use: { storageState: 'storageState.json', ... }
```

And your `global-setup.js` logs in and saves the state.

---

##  Test Data

`utils/testData.js` (example):

```js
module.exports = {
  USERNAME: 'Test2508',
  PASSWORD: 'Thursday@25',
};
```

> For **registration** tests, don’t reuse the same username. Those tests generate a **unique** login each run (timestamp + random).

---

##  How to Run

### Run everything (Chromium)
```bash
npx playwright test --project=chromium --headed
```

### Cross-browser
```bash
npx playwright test --project=chromium --project=firefox --project=webkit
```

### Mobile (if enabled in config)
```bash
npx playwright test --project "Mobile Chrome" --headed
# or
npx playwright test --project "Mobile Safari" --headed
```

### Run a single file
```bash
npx playwright test tests/Login-Logout.spec.js --project=chromium --headed
```

### Run tests matching a title/ID
```bash
npx playwright test -g "TC_05" --project=chromium --headed
```

### Debug with Inspector (Windows)
```bash
set PWDEBUG=1
npx playwright test -g "TC_05" --project=chromium
```

---

## Reports & Evidence

### Open the HTML report
```bash
npx playwright show-report
```

- Each run generates **playwright-report/** with pass/fail summary.
- On failures, screenshots are auto-captured (per config).
- Traces appear on retry runs (`trace: 'on-first-retry'`).

### Custom screenshots in tests
```js
await page.screenshot({ path: `screenshots/after-logout-${Date.now()}.png`, fullPage: true });
await testInfo.attach('proof', { path: file, contentType: 'image/png' });
```

---

##  Wait Strategy & Selectors

- Prefer **role-based selectors**: `getByRole('button', { name: /Login/i })`
- Assertions auto-wait: `await expect(locator).toBeVisible()`
- URL checks: `await expect(page).toHaveURL(/\/profile$/)`
- Robust XPaths only when needed (kept minimal)

---

## What’s Covered (mapping to your Test Cases)

- **TC_01**: `tests/UserRegistration.spec.js` (unique username each run)
- **TC_02**: `tests/Login-Logout.spec.js` (valid + invalid)
- **TC_03/04**: `tests/Vote.Verify.spec.js` (vote + verify comments/overall)
- **TC_05**: `tests/UI-Break.spec.js` (long comment & UI overflow + screenshot)
- **TC_06**: `tests/Profile.Info.spec.js` (save Additional Info + banner)
- **TC_07**: `tests/Logout-AdditionalInfo.spec.js` (bug proof: stale profile after logout)
- **TC_8**: pagination checks (overall page navigation)

---

##  Optional: Page Object Model (POM)

Put reusable page classes in **/pages**:

```js
// pages/LoginPage.js
class LoginPage {
  constructor(page) { this.page = page; }
  async goto() { await this.page.goto('/'); }
  async login(u, p) {
    await this.page.fill('input[placeholder="Login"]', u);
    await this.page.fill('input[type="password"]', p);
    await this.page.getByRole('button', { name: /Login/i }).click();
  }
}
module.exports = { LoginPage };
```

Then in tests:

```js
const { LoginPage } = require('../pages/LoginPage');
const login = new LoginPage(page);
await login.goto();
await login.login(USERNAME, PASSWORD);
```

---

##  Handy npm Scripts (add to `package.json`)

```json
{
  "scripts": {
    "test": "npx playwright test",
    "test:chromium": "npx playwright test --project=chromium --headed",
    "test:all": "npx playwright test --project=chromium --project=firefox --project=webkit",
    "test:mobile:chrome": "npx playwright test --project='Mobile Chrome' --headed",
    "report": "npx playwright show-report",
    "trace:open": "npx playwright show-trace"
  }
}
```

---

##  .gitignore (recommended)

```
# dependencies
node_modules/

# playwright artifacts
/playwright-report/
/test-results/
/screenshots/
/storageState.json
/playwright/.cache/

# logs & OS trash
*.log
.DS_Store
Thumbs.db
```

---

## Recording Tips

- Use **Win+Alt+R** (Xbox Game Bar) or any screen recorder (1080p, 30fps).
- Zoom browser/report to **110%** for readability.
- Run:  
  `npx playwright test --project=chromium --headed` → then `npx playwright show-report`.

---

##  Notes

- Registration test **always** creates a **fresh username** (timestamp + random).
- Some tests intentionally capture a **known bug** (profile still visible after logout) and attach proof.



Happy testing! 
