# Contributing to UnpaidUI

Thank you for your interest in contributing to **UnpaidUI**. This repository is a curated collection of open-source landing page templates located under `unpaidui/`.

Please read these guidelines carefully before opening a Pull Request.

---

## Core Rules

1. **Do NOT edit `README.md`**: The repository maintainer updates the `Templates Collection` table in `README.md` after your Pull Request is merged. PRs that modify `README.md` will be rejected by CI.
2. **Do NOT modify unrelated templates**: Keep your changes strictly scoped to your own template folder (`unpaidui/<template-name>/`) and its showcase image (`showcase/<template-name>.jpg`), unless you are fixing a specific bug in an existing template.
3. **Self-contained projects**: Every template under `unpaidui/<template-name>/` must be an independent project with its own `package.json`, dependencies, and build configuration.
4. **Zero emojis in UI**: Do not use Unicode emojis in buttons, headings, cards, badges, or status indicators. Use vector icons (such as `lucide-react` or custom SVGs).
5. **Clean git history & no build artifacts**: Never commit `node_modules/`, `.next/`, `.nuxt/`, `.vercel/`, or `.env*` files.
6. **Original & licensed assets only**: Only include assets, fonts, and code you have the right to distribute under this repository's MIT License. Do not commit API keys or secrets.

---

## Adding a New Template

### 1. Fork and Clone

```bash
git clone https://github.com/<your-username>/unpaidui.git
cd unpaidui
git checkout -b feat/<template-name>
```

Use lowercase, alphanumeric folder names without spaces (e.g. `unpaidui/nova`, `unpaidui/acme-studio`).

### 2. Build Your Template

Place your project inside `unpaidui/<template-name>/`:

- **Recommended stack**: Next.js (App Router), TypeScript, Tailwind CSS, and `pnpm`.
- Include a concise `README.md` inside `unpaidui/<template-name>/` explaining how to run it locally.
- Include a `.gitignore` inside `unpaidui/<template-name>/` ignoring `node_modules/`, `.next/`, `.vercel/`, and `.env*`.
- Ensure responsive design across desktop and mobile viewports.

### 3. Add a Showcase Preview

Add a high-resolution screenshot of your template's hero/landing page at:

```
showcase/<template-name>.jpg
```

- Recommended aspect ratio: `4:3` or `16:10` (e.g. `1280x960`).
- Keep the file size reasonable (under 500 KB).

### 4. Verify Locally

Before pushing, run the production build from your template directory:

```bash
cd unpaidui/<template-name>
pnpm install
pnpm lint
pnpm build
pnpm start
```

Confirm there are no TypeScript, ESLint, or Next.js build errors, and verify the rendered page in your browser.

### 5. Open a Pull Request

Push your branch to your fork and open a Pull Request against `main` on `paulino237/unpaidui`:

- Fill out the entire Pull Request template checklist.
- Attach a screenshot or short screen recording of the working template.
- Ensure all GitHub Actions CI checks pass.

---

## Fixing a Bug in an Existing Template

1. Create a branch named `fix/<template-name>-<short-description>`.
2. Make minimal, focused changes inside `unpaidui/<template-name>/`.
3. Run `pnpm build` in that template's directory to verify the fix.
4. Open a Pull Request describing the issue and how your change resolves it.
