// Sanity checks for the story graph. Run with: npm run check:story
import assert from 'node:assert/strict';
import { initialState, isLocked, reducer } from '../src/story/engine';
import { ENDINGS, SCREENS, SCREEN_ORDER } from '../src/story/screens';
import type { GameState, ScreenId } from '../src/types';

const MAX_SCREENS = 15;
assert.ok(SCREEN_ORDER.length <= MAX_SCREENS, `Too many screens: ${SCREEN_ORDER.length} (max ${MAX_SCREENS})`);
assert.equal(new Set(SCREEN_ORDER).size, Object.keys(SCREENS).length, 'SCREEN_ORDER must list every screen exactly once');

for (const s of Object.values(SCREENS)) {
  for (const c of s.choices) assert.ok(SCREENS[c.to], `${s.id} -> ${c.id} points to missing screen ${c.to}`);
}

// Walk every path. At screens with a terms box the player may or may not read to the end;
// at the pop-up screen the player may or may not close every pop-up.
const reached = new Set<ScreenId>();
const endingsByPath = new Map<ScreenId, number>();
let paths = 0;

function walk(state: GameState, depth: number) {
  assert.ok(depth < 30, 'Possible loop in the story graph');
  reached.add(state.screen);
  const screen = SCREENS[state.screen];

  const variants: GameState[] = [state];
  if (screen.panel === 'offer' || screen.panel === 'terms') variants.push(reducer(state, { type: 'readTerms' }));
  if (screen.panel === 'popups') variants.length = 0, variants.push(reducer(state, { type: 'adsCleared' }), state);

  for (const v of variants) {
    // Every screen must offer at least one choice that is not locked.
    assert.ok(screen.choices.some((c) => !isLocked(c, v.flags)), `${screen.id} has no available choice`);
    // Text builders must not throw for any flag combination.
    screen.title(v.flags); screen.story(v.flags); screen.appLines?.(v.flags);
    for (const c of screen.choices) {
      if (isLocked(c, v.flags)) continue;
      if (c.restart) { paths += 1; endingsByPath.set(state.screen, (endingsByPath.get(state.screen) ?? 0) + 1); continue; }
      walk(reducer(v, { type: 'choose', choice: c }), depth + 1);
    }
  }
}
walk(initialState(), 0);

for (const id of SCREEN_ORDER) assert.ok(reached.has(id), `Screen never reached: ${id}`);
for (const id of ENDINGS) assert.ok(reached.has(id), `Ending never reached: ${id}`);
assert.equal(ENDINGS.length, 4, 'The proposal promises four endings');

console.log(`OK: ${SCREEN_ORDER.length} screens, ${ENDINGS.length} endings, ${paths} distinct playthroughs checked.`);
