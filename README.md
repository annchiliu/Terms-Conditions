# Terms & Conditions

An interactive story website about **CortexOS**, a fictional brain implant. You play a high school student who is offered the implant for free, then keeps getting asked to accept updates, new terms, and paywalls. Four endings reveal that a version of this story has already happened to real patients.

Built with React, TypeScript, and CSS (Vite). No tracking, no backend: everything stays in the browser.

## Run it

```bash
npm install
npm run dev          # local dev server
npm run build        # typecheck + production build into dist/
npm run check:story  # verifies every screen and all 4 endings are reachable
npm run export:script  # regenerates docs/STORY_SCRIPT.md from the story data
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/story/screens.ts` | **All the story text, choices, and branching.** Edit this to change the script. |
| `src/story/content.ts` | Fictional terms, partners, testimonials, plus the real cases and sources. |
| `src/components/` | Screen panels, SVG illustrations, notifications. |
| `src/styles.css` | The blue-to-red theme (one block per level). |
| `docs/STORY_SCRIPT.md` | Generated script, branch map, and media outline. |

## Publish on GitHub Pages

1. Create a public repository and push this folder to the `main` branch.
2. In the repo, go to Settings, then Pages, and set Source to **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) builds and publishes on every push.

## Accessibility

Keyboard operable, WCAG AA contrast checked, alt text on illustrations, and a Calm mode that disables pop-ups and motion.

## Status

First draft. See "Still to do" in `docs/STORY_SCRIPT.md`.

## License

MIT (see `LICENSE`).
