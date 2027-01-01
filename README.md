<p align="center">
  <img src="app/icon.svg" width="112" alt="Enigma's icon: the letter E lit up on a lampboard" />
</p>

<h1 align="center">Enigma</h1>

<p align="center"><strong>The story of the Enigma machine, with one to try.</strong></p>

<p align="center">
  <a href="https://enigma-cyan-omega.vercel.app"><img alt="Try it at enigma-cyan-omega.vercel.app" src="https://img.shields.io/badge/try_it-enigma--cyan--omega.vercel.app-b8801f?style=for-the-badge&logo=vercel&logoColor=white" /></a>
</p>

<p align="center">
  <a href="https://github.com/RDonnelly88/enigma/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/RDonnelly88/enigma/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-1c1a17?logo=nextdotjs&logoColor=white" />
  <img alt="React" src="https://img.shields.io/badge/React-1c1a17?logo=react&logoColor=61dafb" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-1c1a17?logo=typescript&logoColor=3178c6" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-1c1a17?logo=tailwindcss&logoColor=38bdf8" />
  <img alt="Tested with Vitest and Playwright" src="https://img.shields.io/badge/tested_with-Vitest_%26_Playwright-b8801f?logo=vitest&logoColor=white" />
</p>

<p align="center">
  <a href="https://enigma-cyan-omega.vercel.app"><img src="https://enigma-cyan-omega.vercel.app/opengraph-image" width="720" alt="The picture a shared link to Enigma shows" /></a>
</p>

---

What the Enigma machine was, how it worked, how it was used and how it was broken, told with diagrams you can
play with and a working machine to try.

- **How it worked.** The story, on the home page: what was inside, why it was so strong, and the flaw in it.
- **Try the machine.** The army's three-rotor machine and the navy's four-rotor M4, with every key press
  traced through every part. There are lessons, and real intercepts to decrypt.
- **Breaking Enigma.** From Warsaw to Bletchley Park. Slide a guessed word along a message until it fits, draw
  the menu from it, and run the Bombe until the message reads.
- **A day in 1941.** One day of messages seen from both sides.
- **The U-boat war.** The Battle of the Atlantic, the codebooks taken at sea, and the months the four-rotor
  machine couldn't be read.
- **By computer.** Break a message with no guessed word at all, using Gillogly's statistical attack. It does
  well on long messages with few plugboard cables and, like the method itself, fails on the ten-cable traffic
  of 1939 onwards.
- **Test yourself.** A quiz, and a message to break against the clock, for a codebreaker's certificate.

Everything runs in the browser, and what you type never leaves it. There's no account: lessons, results and
choices stay in your own browser. `/about` says what's real, what's invented and where to read more.

## Running it

```bash
npm install
npm run dev
```

```bash
npm run check       # types, lint, formatting, dead code, unit tests
npm run e2e         # browser tests, on a desktop and a phone
npm run e2e:shots   # screenshots of every page, into e2e/screenshots/
```

## Layout

|                                               |                                                                                             |
| --------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `app/`, `components/`, `hooks/`               | The site. The home page's diagrams are in `components/story/`                               |
| `lib/pages.ts`                                | The pages, in the order the story reads                                                     |
| `lib/enigma.ts`                               | The machine itself: pure functions                                                          |
| `components/machine/`, `hooks/use-machine.ts` | The keyboard, lamps, rotors, plugboard and wiring, and what they're set to                  |
| `lib/messages.ts`, `lib/lessons.ts`           | The real intercepts, the practice messages and the lessons                                  |
| `lib/crib.ts`, `components/breaking/`         | Where a guessed word can go, the Bombe's menu, and the breaking pages' diagrams             |
| `lib/codebreaker.ts`, `lib/corpus.ts`         | The attack by computer, which runs in a worker, and the text it learns letter pairs from    |
| `lib/story/`                                  | What's behind the diagrams: key sheets, stepping, Rejewski's cycles, the Bombe, the convoys |
| `lib/share.ts`                                | A machine's settings as a link, and checking one that's come in                             |
| `lib/glossary.ts`, `lib/quiz.ts`              | The words, and the questions                                                                |
| `lib/motion.ts`                               | How things move, with Motion                                                                |

## How it's kept right

The tests decrypt real messages with the machine: an Operation Barbarossa message, and the M4 message sent to
U-534. They also check the textbook `AAAAA` to `BDZGO`, the middle rotor's double step and the naval rotors'
two notches. If one fails, the machine's wrong.

## Deploying

Vercel deploys `main`, with no environment variables. Visits are counted with Web Analytics, which uses no
cookies.
