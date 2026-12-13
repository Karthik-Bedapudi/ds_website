# Stacks

A digital library and browser lab for Data Science and Cloud Computing. Built with
React, Vite and Tailwind.

## Local development

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production bundle in dist/
npm run preview  # serve the built bundle
```

## Remote browser check (Browserless)

`scripts/browserless-check.mjs` is a small Playwright workflow. It connects to a
managed Chrome on [Browserless](https://browserless.io) over CDP, opens a public
page and prints the page title. Nothing runs on your machine except the Playwright
client (`playwright-core`), so no local browser download is needed.

1. Create an account at <https://browserless.io> and copy the API token from the
   dashboard.
2. Copy the example env file and put the token after `BROWSERLESS_TOKEN=`:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Run the check:

   ```powershell
   npm run browserless:check
   ```

`npm run browserless:check` loads `.env.local` (the git-ignored file) through
`node --env-file-if-exists`. Expected output:

```text
Browserless answered. Page title: Example Domain
```

Optional overrides, set in the same env file:

| Variable | Default | Purpose |
| --- | --- | --- |
| `BROWSERLESS_ENDPOINT` | `wss://production-sfo.browserless.io` | Pick another region, for example `wss://production-lon.browserless.io` |
| `BROWSERLESS_TARGET` | `https://example.com/` | Page to open during the check |

The token is read from the environment only. Do not commit it: `.env.local`
matches `*.local` in `.gitignore`.