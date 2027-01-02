<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Enigma

The [README](README.md) says what it is, how to run it and where things live.

- **The machine has to be right.** `lib/enigma.ts` is pure functions, and the tests decrypt real messages with it. If one of those tests fails, the code's wrong, not the message.
- **History is checked, not remembered.** A date, a name or a number that's shown to people needs a source.
- **Everything runs in the browser.** There's no server code and nothing's fetched. Anything that thinks for more than a moment goes in a worker, like the codebreaker.
- **The home page is the story**, and the pages follow the order in `lib/pages.ts`. The header and each page's closing link both read it.
- **Colours are the tokens in `app/globals.css`**, for light and dark. Green words on the page are `signal-in-ink`, and on paper or behind white they're `signal-in-deep`: `signal-in` itself is too pale to read in light mode.
- **Anything that came in a link could be anything.** `lib/share.ts` checks it before the machine sees it.

# What these apps share

They're all kept alike, so this part's the same in each. Change it in one and change it in the rest.

- **`npm run check` has to pass**: types, lint, formatting, dead code and unit tests. CI runs it, and on a pull request it also builds the site and runs the browser tests against the build (`npm run e2e`).
- **Something that compiles can still be wrong.** Look at any change people can see, on a phone-sized screen and in both light and dark.
- **Anything fetched is React Query's.** The client's made in `components/providers.tsx`. Components and hooks never call `fetch`, which the linter checks, and never keep their own loading or failed state for something they asked for.
- **Movement is Motion's**, from `motion/react`: anything that comes, goes, slides or changes. Use the transitions in `lib/motion.ts` before writing another. CSS keeps only what never stops, and small hover and press effects.
- **Everything respects reduced motion.** `MotionConfig` in `components/providers.tsx` does it for Motion. It drops movement and keeps fades, so anything that should be skipped altogether asks `useReducedMotion()`.
- **The React Compiler does the memoising.** Don't add `useMemo`, `useCallback` or `memo` to make something faster. It may read what a handler uses while it's drawing, so anything that might not be there has to say so in its type: `list.at(i)`, not `list[i]`.
- **Links are checked.** `href`s and `router.push` only take pages that exist. Anything built up from parts is typed `Route`, from `next`.
- **Every page is checked for accessibility**, light and dark, in `e2e/accessibility.spec.ts`. Add new pages to its list, and fix what it finds before thinking of turning a rule off.
- **Work out totals, don't store them.** If two things can disagree, sooner or later they will.
- **Nothing secret in the code or in a `NEXT_PUBLIC_` variable.**
- **Security headers are in `next.config.mjs`**, and are the same everywhere.
- **Comments say why**, and describe the code as it stands: no "previously", "was" or "this replaces", and no `NewThing` or `ThingV2`. Put one at the line it's about, not in a doc.
- **Docs don't repeat what the code knows**, like how many tests there are or which version something is. Those are wrong the moment somebody changes them.
- **Say what a thing is, and move on.** Whoever reads the site, a comment or a doc hasn't heard the objection it's answering, so don't answer it there.
- **British English, in plain words.**
- **A bug gets a test that would have caught it**, and tests check what something does, not how. A test that fails gets fixed, not skipped.
- **No leftovers**: commented-out code, `console.log`, or a `TODO` that doesn't say why.
- **Do what was asked.** If something else needs fixing, say so and leave it. If you're not sure, say that too.
- **Nothing in the code, commits or pull requests mentions AI tools.**
- **Committing, pushing or opening a pull request** follows `.claude/skills/pr/SKILL.md`.
