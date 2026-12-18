# Learning notes

Short "explain it" notes for each change to this repo: what was built, why, and how to talk about it.

## 2026-12-17 — Automated dependency updates with Dependabot

### What was built
`.github/dependabot.yml`, which tells GitHub's Dependabot to open pull requests when this app's npm packages or
the GitHub Actions used in CI have new releases. December needed two manual Next.js security upgrades
(16.5.1, then 16.5.2). With this file, routine updates come in as small PRs that the existing CI already checks.

### How it works, step by step
1. Every Monday, Dependabot compares `package.json`/`package-lock.json` with the npm registry. Once a month, it
   compares the `uses:` lines in `.github/workflows/` with the actions' latest tags.
2. **Cooldown:** a release must be at least 7 days old before Dependabot proposes it. Most malicious or broken
   npm releases (hijacked maintainer accounts, worm-style attacks) are found and removed within days, so a short
   wait greatly lowers the chance of pulling one in.
3. **Groups** turn many PRs into a few. A dependency joins the *first* group it matches, so order matters:
   - `nextjs`: `next` + `eslint-config-next`. They are released together and must stay on the same version.
   - `react`: `react`, `react-dom` and their `@types/*` packages, which must match each other.
   - `runtime-minor-patch` / `dev-minor-patch`: every other minor/patch update, one PR per dependency type.
4. Major versions of the remaining packages match no group, so each one gets its own PR. Breaking changes are
   reviewed one at a time instead of being hidden in a batch.
5. Each PR runs `.github/workflows/ci.yml` (lint, `tsc`, Vitest, `next build`, `npm audit`), so a green PR means
   the update builds and passes the tests.

### Key lines to look at
- `cooldown.default-days: 7`: the supply-chain delay.
- The `groups:` order: framework groups before the catch-all groups.
- `update-types: ["minor", "patch"]` on the catch-all groups: this is what leaves majors as separate PRs.
- `open-pull-requests-limit: 5`: limits how many PRs can be open at once.

### Design choice and alternatives
- **Dependabot vs. Renovate:** Renovate is more configurable (shared presets, auto-merge rules, a dependency
  dashboard), but it needs a GitHub App installed. Dependabot is built into GitHub, needs only this file, and is
  what most interviewers will already know. For a small app it's enough.
- **Grouped vs. one PR per package:** one PR per package makes it easy to see which update broke the build, but
  makes a lot of noise. Grouping minor/patch updates is the usual middle ground. If a grouped PR fails, its CI
  log shows which package broke the build, and that package can be ignored or updated alone.
- **No auto-merge:** auto-merge would need extra workflow permissions or repository settings. Merging is still a
  manual click after CI is green.
- **Security updates** (PRs for known CVEs) are a separate Dependabot feature, turned on in repository settings.
  The cooldown doesn't apply to them. The `npm audit --audit-level=high` CI step remains the backstop either way.

### How to verify locally
```bash
pip install check-jsonschema
check-jsonschema --builtin-schema vendor.dependabot .github/dependabot.yml   # schema check
```
After the file is merged, the repository's **Insights → Dependency graph → Dependabot** tab shows the last check
and any errors. PRs appear on the next scheduled run.

### Interview questions
1. **How do you keep dependencies up to date without breaking production?** Automated update PRs (Dependabot or
   Renovate) that must pass the same CI as any change: lint, type-check, tests, build and an audit. Minor and
   patch updates are batched. Majors are reviewed one at a time. The lockfile makes every install reproducible.
2. **What is a dependency cooldown, and why use one?** A minimum age before a new release is proposed. Compromised
   npm packages are usually found and unpublished within hours or days, so waiting a week avoids most of them.
   The cost is getting fixes slightly later. Security updates skip the wait, so that cost is small.
3. **Why group `next` with `eslint-config-next`?** They're versioned together. Updating only one leaves the lint
   config out of step with the framework, which can break lint or hide real rule changes. Grouping guarantees
   they move in a single PR.

## 2026-12-15 — Agent console: timer cleanup, fixed timestamps, first unit tests

### What was built
- **Fixed duplicated lines.** In `npm run dev` the "Live AI Agent Activity" console printed every line twice
  (22 rows instead of 11).
- **Fixed moving timestamps.** Every row showed the current time, so all earlier timestamps changed whenever a new
  line arrived.
- **First unit tests** (`tests/ai-console.test.tsx`, Vitest + Testing Library), run in CI. Three of the four fail on
  the old code, which shows they catch these bugs.

### How it works
1. On mount, the effect schedules one `setTimeout` per log line and keeps the timer ids in an array.
2. The effect returns a cleanup function that clears those timers. React runs it on unmount.
3. In development, Strict Mode mounts, unmounts and mounts each component again to expose missing cleanup. Before the
   fix both mounts' timers kept running, so each line was added twice. Now the first set is cancelled.
4. The timestamp is created inside the timer callback and stored with the line. Rendering only displays it.

### Key lines to look at
- `components/ai-console.tsx`: `return () => timers.forEach(clearTimeout)` and the `VisibleLog` type.
- `tests/ai-console.test.tsx`: fake timers plus a pinned `Math.random()` make the random delays exact, so the tests
  finish in milliseconds and never flake.

### Design choice and alternatives
- **Cleanup, not a "has already run" ref.** A ref would hide the duplicates in development but leave the timers
  running after the user navigates away. Cleanup fixes the cause.
- **Vitest instead of Jest.** It handles TypeScript and JSX without extra Babel setup. Version 4 is used because
  version 5 requires Node 22, while this project supports Node 20.
- **jsdom instead of a real browser.** This logic is timers and state, so a simulated DOM is enough and much faster.
  Layout or navigation checks would need Playwright.

### How to run and verify locally
```bash
npm ci
npm test
npm run dev   # the console shows 11 lines, each with its own fixed time
```
If npm 10 crashes with `Cannot read properties of null (reading 'edgesOut')` while *adding* packages, use
`npx npm@11 install ...`. `npm ci` works on both versions.

### Interview questions
1. **Why did the bug only show in development?** Strict Mode's extra mount happens only there. The missing cleanup was
   still a production bug: leaving the page left its timers running.
2. **Why is `new Date()` in render a problem?** Render should be pure: the same state should give the same output.
   Reading the clock makes the output depend on when React happens to re-render.
3. **How do you test code that uses timers and randomness?** Replace both with controlled versions: fake timers to move
   the clock, and a fixed random value. Then assert on what the user sees.

## 2026-12-15 — Next.js 16.5.2 security release: patching and triage

### What was built
- `next` and `eslint-config-next` 16.5.1 → **16.5.2**, the fixed version in the
  [December 2026 Next.js security release](https://nextjs.org/blog/december-2026-security-release) (8 advisories, 6 rated high).
- `semver` 6.3.1 → 6.3.2 and 7.7.3 → 7.8.6 (transitive, lint tooling only), fixing a regular-expression DoS
  ([GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6)). `npm audit` is back to 0.

### How it works: triage, then patch
"Affected version" and "actually exposed" are different questions. Each advisory needs a feature to be in use:

| Advisory | Needs | Used here? |
|---|---|---|
| Credential disclosure via Server Action redirects (GHSA-4f2j-f7g9-g3gf) | A Server Action that redirects | No Server Actions |
| Build artifacts exposed by unsafe `distDir` (GHSA-rq6j-fh97-5944) | Custom `distDir` inside a served folder | No, default `.next` |
| DoS via `HEAD` on streaming routes (GHSA-88fg-wmqf-r2vf) | Streaming route handlers | No `route.ts` files |
| XSS via cross-origin `<Link>` prefetch (GHSA-v7pf-f7p7-pj9g) | Attacker-influenced link targets | No, links are hard-coded or absent |
| Image optimizer DoS, TIFF and PNG (GHSA-8887-pcm3-cj28, GHSA-7v27-pfr2-q832) | Attacker-controlled images at an allowed source | No uploads, no remote images |
| Middleware authorization bypass (GHSA-v3w4-h9c5-whmh) | Query-based auth in middleware | No middleware |
| Turbopack font fetch trusts compromised CAs (GHSA-ccxq-p9j9-rxm5) | Fetching Google Fonts during the build | **Yes**, `next/font/google` |

Only the last one applies, at build time, and it needs an attacker who can intercept the font download with a
trusted certificate. So the real risk was low. We patched the same day anyway: it's a patch-level bump with tests,
and the table stops being true the moment someone adds a Server Action or an upload form.

### Key lines to look at
- `package.json`: exact pins (`"next": "16.5.2"`, no `^`), so a framework upgrade is always a reviewed change.
- `app/layout.tsx`: the `next/font/google` import, which is what makes the font advisory relevant.

### Design choice and alternatives
- **Patch bump only.** React 19.3 is available, but mixing a minor upgrade into a security fix makes it harder to
  review and to revert.
- **Wait a few days before adopting a new release?** That's a sensible default against compromised packages.
  A coordinated security release is the exception: the advisories are public, so waiting has its own risk.
- **`npm audit fix`, never `--force`.** Without `--force`, npm stays inside the declared version ranges.
- `npm audit` did not list the Next.js advisories on release day, so a green audit isn't proof of being patched.
  Follow the framework's own security announcements too.

### How to verify locally
```bash
npm ci
npm ls next semver          # next 16.5.2, semver 6.3.2 / 7.8.6
npm run lint && npx tsc --noEmit && npm run build && npm audit
```

### Interview questions
1. **A critical framework CVE lands. What do you do first?** Check whether the running version is in the affected
   range, then whether the vulnerable feature is used and reachable. That sets the urgency. Then apply the smallest
   fixed version, run the checks, deploy, and confirm the deployed version.
2. **Why patch if you aren't exposed?** Exposure depends on today's code, which changes. A small patch now is cheaper
   than re-checking the analysis on every future pull request.
3. **What is a transitive dependency and how do you fix one?** A package your dependencies pull in (here `semver`,
   through ESLint plugins). If a fixed version fits the parent's range, updating the lockfile is enough. If not,
   upgrade the parent or use npm `overrides`.

## 2026-12-12 — Security upgrade (Next.js 16.5.1), lint fixes, and CI

### What was built
- **Dependency security upgrade.** `next` 16.0.10 → 16.5.1, `react`/`react-dom` 19.2.1 → 19.2.9,
  `eslint-config-next` to match, plus `npm audit fix` for transitive packages. `npm audit` went from
  **17 advisories (2 critical, 11 high)** to **0**. The critical/high ones in `next` included a DoS through
  React Server Components request deserialization and HTTP request smuggling in rewrites; most of the
  others were ReDoS/DoS bugs in build tooling (`minimatch`, `picomatch`, `brace-expansion`, `postcss`).
- **Lint errors fixed** (lint was failing before, so it could not be enforced in CI):
  - `components/dashboard/threat-monitor.tsx`: the `useEffect(() => setMounted(true))` hydration guard
    replaced by a small hook, `lib/hooks/use-has-mounted.ts`.
  - `app/metrics/page.tsx`: `any` props replaced with a typed `MetricCardProps` (`icon: LucideIcon`).
  - Unused imports/params removed.
- **CI** (`.github/workflows/ci.yml`): `npm ci` → lint → type-check → build → `npm audit --audit-level=high`
  on every push to `main` and every pull request.
- README: CI badge, correct versions (Next.js 16, Tailwind 4), Node 20.9+ prerequisite, a "Checks" section.

### How it works
1. `npm ci` installs exactly the tree in `package-lock.json` (it fails if `package.json` and the lock
   disagree), so CI builds what was reviewed. `actions/setup-node` with `cache: npm` caches the npm
   download cache keyed on the lockfile hash.
2. Lint and `tsc --noEmit` are separate steps: ESLint catches React/Next rule violations, `tsc` catches type
   errors that `next build` would also catch, but faster and with clearer output.
3. `next build` prerenders all 8 routes as static pages, which proves the upgrade didn't break rendering.
4. `npm audit --audit-level=high` exits non-zero only for high/critical advisories.
5. `permissions: contents: read` gives the job's `GITHUB_TOKEN` read-only access (least privilege), and
   `concurrency` cancels superseded runs on the same branch.

### Key lines to look at
- `lib/hooks/use-has-mounted.ts`: `useSyncExternalStore(subscribe, () => true, () => false)`. React calls
  the **server snapshot** (`false`) during SSR and hydration, then the **client snapshot** (`true`), so the chart
  renders only in the browser, with no extra render and no state set inside an effect.
- `.github/workflows/ci.yml`: the `permissions` block and the audit step.

### Design choice and alternatives
- **Minor bump within Next 16, not a jump to a canary:** 16.5.1 is the `latest` tag and fixes every advisory.
  Exact version pins were kept to match how the repo already pinned `next`/`react`.
- **Mount guard options:** `next/dynamic(..., { ssr: false })` would also work, but it code-splits the
  component and needs a wrapper because `ssr: false` isn't allowed in Server Components. The
  `useSyncExternalStore` hook is tiny, reusable and what React's docs recommend.
- **Audit level:** `high` rather than `moderate`, so low-impact dev-tool advisories don't block unrelated PRs.
  The trade-off is that a new advisory can turn CI red on a PR that didn't cause it. That's intentional: it
  surfaces the problem quickly.

### How to verify locally
```bash
npm ci
npm run lint && npx tsc --noEmit && npm run build && npm audit --audit-level=high
npm start   # then open http://localhost:3000, /metrics, /threats ...
```

### Interview questions
1. **Why `npm ci` instead of `npm install` in CI?** It installs exactly what the lockfile pins, never rewrites
   it, starts from a clean `node_modules`, and fails if the lockfile is out of sync. That gives reproducible builds.
2. **What does `permissions: contents: read` do?** It limits the automatic `GITHUB_TOKEN` to read-only access, so a
   compromised action or dependency in the job can't push code or edit releases. That's least privilege for CI.
3. **Why was there a hydration problem with the chart?** Recharts measures DOM size, which doesn't exist on the
   server, so server and client HTML would differ. Rendering it only after hydration (server snapshot `false`,
   client snapshot `true`) avoids the mismatch.
