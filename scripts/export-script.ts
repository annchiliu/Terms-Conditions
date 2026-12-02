// Generates docs/STORY_SCRIPT.md from the story data so the script and the site never drift apart.
// Run with: npm run export:script
import { writeFileSync } from 'node:fs';
import { DEFAULT_FLAGS, SCREENS, SCREEN_ORDER } from '../src/story/screens';
import { REAL_CASES, ORIENTATION, SOURCES } from '../src/story/content';
import type { Flags, Screen } from '../src/types';

const base: Flags = { ...DEFAULT_FLAGS, name: 'Jordan', data: 'full', updated: true, plan: 'pro', privacyPlus: false, readTerms: true };
const alt: Flags = { ...DEFAULT_FLAGS, name: 'Jordan', data: 'limited', nagged: true, updated: false, plan: 'free', privacyPlus: true, guard: true };

function variants(_s: Screen, pick: (f: Flags) => string[]) {
  const a = pick(base);
  const b = pick(alt).filter((x) => !a.includes(x));
  return { a, b };
}

const out: string[] = [];
out.push(`# Terms & Conditions: Story Script and Outline (1st Draft)

*Multimodal Project, interactive story website. Fictional product: CortexOS.*

## What this draft contains

- A **working, playable prototype** (React, TypeScript, CSS) with all ${SCREEN_ORDER.length} screens, four endings, and the blue-to-red design shift.
- The **full script** below, generated from the same data the site uses.
- A **media outline** for each screen (what image, interaction, or effect appears there).
- The **real-world reveal** with sources, and my ethical orientation toward the issue.

## Audience and goal

Teens and young adults who routinely tap "Agree" without reading. The goal is to let them *feel* how a series of small, reasonable-seeming consents can end somewhere exploitative, then show that a version of this has already happened to real patients. Tone: friendly and polished at first, then pushy and erratic. Design: clean blue screens that degrade into red, cluttered ones.

## Branch map

\`\`\`
1 Title
2 The offer ── No thanks ──────────────────────────────► Ending 4: The Opt-Out ─┐
   └ Accept
3 First launch (Allow All / Essential only)
4 Week 3 (Install / Remind me later)
5 Update 2.0 terms (Agree / Decline) ── scroll to the end = "read the terms"
6 Trial ends ── Subscribe ───────────────┐
   └ Stay on Basic ─► 7 Ads and fake virus alert (FIX NOW / close everything)
8 Who gets your data (Privacy+ / Keep sharing) ◄┘
9 The shutdown email
   ├ Join Legacy Care ───────────────────────────────► Ending 1: Locked In ────┤
   ├ Do nothing ─────────────────────────────────────► Ending 2: Left in the Dark ┤
   └ Request my data + complaint (only if you read Section 16)
                                                      ► Ending 3: Know Your Rights ┤
14 The reveal: what you agreed to, tricks used, real cases, where I land, sources ◄─┘
\`\`\`

Screens 10 to 13 are the four endings; screen 14 is the shared reveal.

## Script by screen
`);

SCREEN_ORDER.forEach((id, i) => {
  const s = SCREENS[id];
  out.push(`### Screen ${i + 1}: ${s.step}`);
  out.push(`*Design level ${s.level} of 5${s.theme ? ' (sober reveal theme)' : ''}.*\n`);
  out.push(`**On screen title:** ${s.title(base)}\n`);
  const story = variants(s, s.story);
  out.push('**Narration**\n');
  story.a.forEach((p) => out.push(`> ${p}\n`));
  story.b.forEach((p) => out.push(`> *(variant)* ${p}\n`));
  if (s.appLines) {
    const app = variants(s, s.appLines);
    out.push('**App voice**\n');
    [...app.a, ...app.b.map((x) => `(variant) ${x}`)].forEach((p) => out.push(`- ${p}`));
    out.push('');
  }
  out.push('**Choices**\n');
  s.choices.forEach((c) => {
    out.push(`- **${c.label}**${c.sub ? ` *(${c.sub})*` : ''} → ${SCREENS[c.to].step}${c.lockedUnless ? ` *(locked unless: ${c.lockedUnless.note})*` : ''}`);
  });
  out.push('');
  if (s.trick) out.push(`**Dark pattern shown to the player:** ${s.trick.name}. ${s.trick.text}\n`);
  out.push('**Media and interaction outline**\n');
  s.media.forEach((m) => out.push(`- ${m}`));
  out.push('');
});

out.push('## Ethical orientation (shown on the reveal screen)\n');
ORIENTATION.forEach((o, i) => out.push(`${i + 1}. **${o.title}** ${o.text}`));
out.push('\n## Real cases used in the reveal\n');
REAL_CASES.forEach((c) => out.push(`- **${c.label}.** ${c.body} *(${c.source})*`));
out.push('\n## Sources\n');
SOURCES.forEach((s) => out.push(`- ${s.title}. ${s.detail}. ${s.url}`));
out.push(`
## Accessibility measures already in the draft

- Readable system fonts at 17 to 18 px, and every theme color pair is checked against WCAG AA contrast (\`scripts/check-contrast.ts\`).
- Alt text on every meaningful illustration; decorative elements are hidden from screen readers.
- Fully keyboard-operable, with a skip link, visible focus rings, and focus moved to the heading on each new screen.
- **Calm mode** (on by default if the device asks for reduced motion) turns off pop-ups, ticker, countdown, and shake effects. Nothing flashes faster than once per second.
- Responsive layout tested at laptop and phone widths.

## Still to do (Weeks 3 and 4 of the timeline)

- Replace placeholder SVG art with final illustrations and add alt text to each.
- Add the Maryland angle from my policy brief to the reveal.
- Add text-message mockups on the data screen and sound design (optional).
- Peer testing outside of class; revise wording and difficulty of the pop-up screen.
- Publish to GitHub Pages and submit.
`);

writeFileSync(new URL('../docs/STORY_SCRIPT.md', import.meta.url), out.join('\n'));
console.log('Wrote docs/STORY_SCRIPT.md');
