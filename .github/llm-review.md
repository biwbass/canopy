# Notes for the LLM reviewer

The reviewer ([biwbass/llm-reviewer](https://github.com/biwbass/llm-reviewer))
reads this file from the base branch.

## How this repo works

- A React 19 + TypeScript app built with Vite 7. `npm run dev` runs it,
  `npm run build` type-checks (`tsc -b`) and writes the site to `dist/`.
- Early days: Tailwind CSS 4 and React Router 7 are installed, but not wired
  in yet. Adding them is expected, not a mistake.
- `package-lock.json` is generated; the reviewer skips it.

## The reviewer's own workflow

- `.github/workflows/llm-review.yml` calls a reusable workflow in
  `biwbass/llm-reviewer`, which isn't in this repo.
- It needs no `secrets:` block: the router key is in the
  runner's environment, and the review App's key comes from OpenBao at run
  time, for which the caller grants `id-token: write`.
- It already skips drafts and PRs from forks.

## What's worth a comment

- Type errors or `any` that hides a real bug, and React mistakes that cause
  wrong renders or state mutation.
- A secret, key or token committed in any form, including in `.env` files.
