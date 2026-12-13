// Remote-browser smoke check for Stacks.
// Playwright connects to a Browserless managed Chrome over CDP and reads the
// title of a public page. The token comes from the BROWSERLESS_TOKEN env var.
// Run it with: npm run browserless:check  (loads .env.local)

import { chromium } from "playwright-core";

const TOKEN = process.env.BROWSERLESS_TOKEN;
const ENDPOINT = process.env.BROWSERLESS_ENDPOINT || "wss://production-sfo.browserless.io";
const TARGET = process.env.BROWSERLESS_TARGET || "https://example.com/";

if (!TOKEN) {
  console.error(
    "BROWSERLESS_TOKEN is not set. Copy .env.example to .env.local and add your token.",
  );
  process.exit(1);
}

let browser;
try {
  // connectOverCDP is the connection method Browserless recommends for Playwright.
  browser = await chromium.connectOverCDP(`${ENDPOINT}?token=${encodeURIComponent(TOKEN)}`);

  // Reuse the default context so the remote launch settings stay in effect.
  const context = browser.contexts()[0];
  const page = await context.newPage();
  await page.goto(TARGET, { waitUntil: "domcontentloaded" });

  console.log(`Browserless answered. Page title: ${await page.title()}`);
} catch (error) {
  console.error(`Browserless check failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close().catch(() => {});
}
