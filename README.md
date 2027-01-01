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
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-1c1a17?logo=nextdotjs&logoColor=white" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-1c1a17?logo=react&logoColor=61dafb" />
  <img alt="TypeScript 7" src="https://img.shields.io/badge/TypeScript-7-1c1a17?logo=typescript&logoColor=3178c6" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-1c1a17?logo=tailwindcss&logoColor=38bdf8" />
  <img alt="Node 24" src="https://img.shields.io/badge/Node-24-1c1a17?logo=nodedotjs&logoColor=5fa04e" />
  <img alt="Tested with Vitest and Playwright" src="https://img.shields.io/badge/tested_with-Vitest_%26_Playwright-b8801f?logo=vitest&logoColor=white" />
</p>

---

The story of the Enigma machine, told with interactive diagrams: what it was,
how it works, how it was used, why it was so strong and how it was broken. With
a working machine to try, every key press traced from key to lamp.

The home page is the story. The simulator is at `/machine`; the two breaking
pages are `/crib` and `/codebreaker`.

It models the army's three-rotor M3 and the navy's four-rotor M4, with
rotors I to VIII, reflectors A, B and C, the thin reflectors and the Beta and
Gamma wheels. Two real intercepted messages are included to decrypt.

Two more pages are about breaking it. The crib dragger slides a guessed word
along an intercept and rules out every position where a letter would encrypt
as itself, then draws the menu Turing's Bombe was wired from. The codebreaker
recovers a key from the ciphertext alone with Gillogly's statistical attack,
running in a Web Worker: it succeeds on long messages with a light plugboard
and, like the method itself, fails on the ten-cable traffic of 1939 onwards.

## Running it

```bash
npm install
npm run dev       # http://localhost:3000
npm run check     # types, lint, formatting, dead code, unit tests
npm run e2e       # Playwright, desktop and phone
```

## Where things live

|                        |                                                                                                                                         |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `lib/enigma.ts`        | The machine itself: pure functions, no UI                                                                                               |
| `lib/messages.ts`      | The historical intercepts and the practice messages                                                                                     |
| `lib/crib.ts`          | Crib positions and the Bombe's menu                                                                                                     |
| `lib/codebreaker.ts`   | The ciphertext-only attack; `lib/corpus.ts` is the text it learns letter pairs from                                                     |
| `hooks/use-machine.ts` | Machine state for the page: settings, tape, held key                                                                                    |
| `components/machine/`  | Keyboard, lampboard, rotors, plugboard, the lid and the wiring view                                                                     |
| `components/story/`    | The story's interactive diagrams                                                                                                        |
| `components/ui/`       | The design system: slider, rail, chapter, demo frame, column chart                                                                      |
| `lib/story/`           | The logic behind the story's diagrams: key sheets, stepping, frequencies, the 1930s procedure, Rejewski's cycles and Turing's loop test |
| `components/breaking/` | The breaking pages' interactive diagrams                                                                                                |
| `tests/`               | The machine checked against known historical settings and messages                                                                      |
| `e2e/`                 | Playwright; `screenshots.spec.ts` is the visual record                                                                                  |

The unit tests are the proof the machine is right: the `AAAAA` → `BDZGO`
check value, the middle rotor's double step, the two-notch naval rotors, and
full decrypts of an Operation Barbarossa message and an M4 message to U-534.

## Deploying

Vercel, with no environment variables: there's no backend. Merging to `main`
deploys production, and every branch gets a preview.
