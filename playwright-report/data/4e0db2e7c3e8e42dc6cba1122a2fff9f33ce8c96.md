# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Login Page >> Successful login >> should login with valid user credentials and land on dashboard @smoke
- Location: tests/login.spec.ts:16:9

# Error details

```
TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
Call log:
  - waiting for getByRole('heading', { name: /sign in/i }) to be visible

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e8]:
    - img [ref=e10]
    - generic [ref=e11]:
      - heading "Olympus Login" [level=3] [ref=e12]
      - generic [ref=e13]:
        - generic [ref=e14]: Email Address
        - textbox [ref=e15]
      - generic [ref=e16]:
        - generic [ref=e17]: Password
        - textbox "Password" [ref=e18]
        - img [ref=e20]
      - generic [ref=e21]:
        - link "Forgot password?" [ref=e23] [cursor=pointer]:
          - /url: "#"
        - button "Login" [ref=e25] [cursor=pointer]
      - generic [ref=e28]: Or
      - link "Continue with google" [ref=e30] [cursor=pointer]:
        - /url: https://olympus.mygreatlearning.com/login/google
        - img [ref=e32]
        - generic [ref=e33]: Continue with google
  - iframe [ref=e36]:
    - generic [ref=f1e5]:
      - generic [ref=f1e6]:
        - text: protected by
        - strong [ref=f1e7]: reCAPTCHA
      - generic [ref=f1e9]:
        - text: This site is exceeding
        - link "reCAPTCHA Enterprise free quota" [ref=f1e10] [cursor=pointer]:
          - /url: https://cloud.google.com/recaptcha/docs/billing-information
        - text: .
```

# Test source

```ts
  20  |   }
  21  | 
  22  |   async goBack(): Promise<void> {
  23  |     await this.page.goBack();
  24  |     await this.page.waitForLoadState('networkidle');
  25  |   }
  26  | 
  27  |   async getTitle(): Promise<string> {
  28  |     return this.page.title();
  29  |   }
  30  | 
  31  |   async getCurrentUrl(): Promise<string> {
  32  |     return this.page.url();
  33  |   }
  34  | 
  35  |   // ── Element Interactions ───────────────────────────────────────────────────
  36  | 
  37  |   async click(locator: Locator): Promise<void> {
  38  |     await locator.waitFor({ state: 'visible' });
  39  |     await locator.click();
  40  |   }
  41  | 
  42  |   async fill(locator: Locator, value: string): Promise<void> {
  43  |     await locator.waitFor({ state: 'visible' });
  44  |     await locator.clear();
  45  |     await locator.fill(value);
  46  |   }
  47  | 
  48  |   async selectOption(locator: Locator, value: string): Promise<void> {
  49  |     await locator.waitFor({ state: 'visible' });
  50  |     await locator.selectOption(value);
  51  |   }
  52  | 
  53  |   async check(locator: Locator): Promise<void> {
  54  |     await locator.waitFor({ state: 'visible' });
  55  |     await locator.check();
  56  |   }
  57  | 
  58  |   async uncheck(locator: Locator): Promise<void> {
  59  |     await locator.waitFor({ state: 'visible' });
  60  |     await locator.uncheck();
  61  |   }
  62  | 
  63  |   async hover(locator: Locator): Promise<void> {
  64  |     await locator.waitFor({ state: 'visible' });
  65  |     await locator.hover();
  66  |   }
  67  | 
  68  |   async doubleClick(locator: Locator): Promise<void> {
  69  |     await locator.waitFor({ state: 'visible' });
  70  |     await locator.dblclick();
  71  |   }
  72  | 
  73  |   async clearAndType(locator: Locator, value: string): Promise<void> {
  74  |     await locator.waitFor({ state: 'visible' });
  75  |     await locator.clear();
  76  |     await locator.pressSequentially(value, { delay: 50 });
  77  |   }
  78  | 
  79  |   async uploadFile(locator: Locator, filePath: string): Promise<void> {
  80  |     await locator.setInputFiles(filePath);
  81  |   }
  82  | 
  83  |   async pressKey(key: string): Promise<void> {
  84  |     await this.page.keyboard.press(key);
  85  |   }
  86  | 
  87  |   // ── Getters ────────────────────────────────────────────────────────────────
  88  | 
  89  |   async getText(locator: Locator): Promise<string> {
  90  |     return (await locator.textContent()) ?? '';
  91  |   }
  92  | 
  93  |   async getValue(locator: Locator): Promise<string> {
  94  |     return locator.inputValue();
  95  |   }
  96  | 
  97  |   async getAttribute(locator: Locator, attr: string): Promise<string | null> {
  98  |     return locator.getAttribute(attr);
  99  |   }
  100 | 
  101 |   async isVisible(locator: Locator): Promise<boolean> {
  102 |     return locator.isVisible();
  103 |   }
  104 | 
  105 |   async isEnabled(locator: Locator): Promise<boolean> {
  106 |     return locator.isEnabled();
  107 |   }
  108 | 
  109 |   async isChecked(locator: Locator): Promise<boolean> {
  110 |     return locator.isChecked();
  111 |   }
  112 | 
  113 |   async getCount(locator: Locator): Promise<number> {
  114 |     return locator.count();
  115 |   }
  116 | 
  117 |   // ── Waits ──────────────────────────────────────────────────────────────────
  118 | 
  119 |   async waitForVisible(locator: Locator, timeout = 10_000): Promise<void> {
> 120 |     await locator.waitFor({ state: 'visible', timeout });
      |                   ^ TimeoutError: locator.waitFor: Timeout 10000ms exceeded.
  121 |   }
  122 | 
  123 |   async waitForHidden(locator: Locator, timeout = 10_000): Promise<void> {
  124 |     await locator.waitFor({ state: 'hidden', timeout });
  125 |   }
  126 | 
  127 |   async waitForUrl(pattern: string | RegExp, timeout = 15_000): Promise<void> {
  128 |     await this.page.waitForURL(pattern, { timeout });
  129 |   }
  130 | 
  131 |   async waitForNetworkIdle(): Promise<void> {
  132 |     await this.page.waitForLoadState('networkidle');
  133 |   }
  134 | 
  135 |   async scrollIntoView(locator: Locator): Promise<void> {
  136 |     await locator.scrollIntoViewIfNeeded();
  137 |   }
  138 | 
  139 |   // ── Assertions ─────────────────────────────────────────────────────────────
  140 | 
  141 |   async assertVisible(locator: Locator): Promise<void> {
  142 |     await expect(locator).toBeVisible();
  143 |   }
  144 | 
  145 |   async assertHidden(locator: Locator): Promise<void> {
  146 |     await expect(locator).toBeHidden();
  147 |   }
  148 | 
  149 |   async assertText(locator: Locator, text: string): Promise<void> {
  150 |     await expect(locator).toHaveText(text);
  151 |   }
  152 | 
  153 |   async assertContainsText(locator: Locator, text: string): Promise<void> {
  154 |     await expect(locator).toContainText(text);
  155 |   }
  156 | 
  157 |   async assertValue(locator: Locator, value: string): Promise<void> {
  158 |     await expect(locator).toHaveValue(value);
  159 |   }
  160 | 
  161 |   async assertEnabled(locator: Locator): Promise<void> {
  162 |     await expect(locator).toBeEnabled();
  163 |   }
  164 | 
  165 |   async assertDisabled(locator: Locator): Promise<void> {
  166 |     await expect(locator).toBeDisabled();
  167 |   }
  168 | 
  169 |   async assertChecked(locator: Locator): Promise<void> {
  170 |     await expect(locator).toBeChecked();
  171 |   }
  172 | 
  173 |   async assertUrl(pattern: string | RegExp): Promise<void> {
  174 |     await expect(this.page).toHaveURL(pattern);
  175 |   }
  176 | 
  177 |   async assertTitle(pattern: string | RegExp): Promise<void> {
  178 |     await expect(this.page).toHaveTitle(pattern);
  179 |   }
  180 | 
  181 |   async assertCount(locator: Locator, count: number): Promise<void> {
  182 |     await expect(locator).toHaveCount(count);
  183 |   }
  184 | 
  185 |   // ── Screenshot ─────────────────────────────────────────────────────────────
  186 | 
  187 |   async takeScreenshot(name: string): Promise<Buffer> {
  188 |     return this.page.screenshot({
  189 |       path: `test-results/screenshots/${name}.png`,
  190 |       fullPage: true,
  191 |     });
  192 |   }
  193 | 
  194 |   // ── Abstract ───────────────────────────────────────────────────────────────
  195 | 
  196 |   abstract isLoaded(): Promise<void>;
  197 | }
  198 | 
```