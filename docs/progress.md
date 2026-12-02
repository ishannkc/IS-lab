# Progress log

## Step 1 — Scaffold the project

**Skills announced:** Ponytail (planning, file structure, review)

**What was done**

- The repo already contained a create-next-app scaffold (Next.js 16.5.0, React 19.3.1,
  TypeScript strict, Tailwind CSS v4 via `@tailwindcss/turbopack`, ESLint flat config).
  It was reused rather than regenerated, so `app/` was moved to `src/app/` and the
  `@/*` path alias in `tsconfig.json` now points at `./src/*`.
- Removed the `next/font/google` Geist imports from `src/app/layout.tsx`. AGENTS.md
  section 1 allows the system Apple stack only, so no font is downloaded at build time.
  The real layout, nav and footer land in Step 5.
- Replaced the create-next-app demo page with a blank `src/app/page.tsx`, and reduced
  `src/app/globals.css` to the Tailwind import. Design tokens arrive in Step 2.
- Installed Vitest 5.1.2 and added `npm run test`. This required bumping `@types/node`
  from `^20` to `^26` because Vitest 5 wants Node types 22+ and the local runtime is
  Node 26.
- Created the section 5 folder structure under `src/`, with empty placeholder files for
  the components, demos and ciphers. The components are intentionally empty until their
  own step fills them in.
- Created this log.

**Deviations from AGENTS.md**

- `src/lib/ciphers/ciphers.test.ts` was not created. An empty test file makes Vitest
  fail with "No test suite found in file", so the file is created with real tests in
  Step 4.
- `npm run test` currently runs `vitest run --passWithNoTests`. Remove that flag in
  Step 4 once the cipher tests exist, so a run with zero tests can never look green.
- `src/app/experiments/[slug]/page.tsx` holds a minimal `return null` component instead
  of being empty, because Next.js refuses to build a route file with no default export.
  Step 7 replaces it with the real report page.
- The default create-next-app `public/*.svg` files are still present. They are unused;
  removing them is a deletion, so it waits for the user's approval (Step 10 cleanup).
- The working tree already had one uncommitted change before this step started:
  `app/favicon.ico` deleted. It was left as found.
- `next dev` appends a Next.js agent-rules block to `AGENTS.md` on every start. The file
  is listed in `.gitignore`, so it never dirties the working tree. Left as generated.

**Checks**

- `npm run lint` — pass (no output, no warnings)
- `npm run test` — pass (no test files yet, exit 0)
- `npm run build` — pass (compiled successfully, 4 static pages generated)
- `npm run dev` — pass (`GET / 200 in 149ms`, no errors in the server output; the
  response body is a blank document containing only `<body><main>`) 
- Cipher files import React — not applicable yet, no cipher code exists.

**Hand-over:** waiting for the user to commit Step 1 before Step 2.

### Follow-up (same step, requested during review)

Disabled `cacheComponents` in `next.config.ts`. `partialPrefetching` depends on it, so that
flag was removed too — Next.js refuses to build with `partialPrefetching` alone. Recheck:
build and lint pass. Route table now lists `/experiments/[slug]` as dynamic instead of
partially prerendered; Step 7's `generateStaticParams` makes it static again.
