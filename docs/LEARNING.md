# Learning notes

Short "explain it" notes for each change to this repo: what was built, why, and how to talk about it.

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
