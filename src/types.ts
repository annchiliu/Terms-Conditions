export type ScreenId =
  | 'intro'
  | 'offer'
  | 'permissions'
  | 'honeymoon'
  | 'update'
  | 'paywall'
  | 'ads'
  | 'data'
  | 'sunset'
  | 'ending_locked'
  | 'ending_dark'
  | 'ending_rights'
  | 'ending_optout'
  | 'reveal';

/** 0 = calm blue, 5 = red and chaotic. The reveal uses its own sober theme. */
export type Level = 0 | 1 | 2 | 3 | 4 | 5;

export type PanelKind =
  | 'title'
  | 'offer'
  | 'permissions'
  | 'stats'
  | 'terms'
  | 'paywall'
  | 'popups'
  | 'partners'
  | 'sunset'
  | 'timeline'
  | 'ending'
  | 'reveal';

export interface Flags {
  name: string;
  /** Which data permissions the player granted on first launch. */
  data: 'full' | 'limited' | null;
  /** Player postponed the update at least once. */
  nagged: boolean;
  /** Player accepted the v2.0 terms (true) or declined them (false). */
  updated: boolean | null;
  /** Player scrolled to the end of a terms excerpt (and saw Section 16). */
  readTerms: boolean;
  plan: 'free' | 'pro' | null;
  /** Installed the "CortexGuard" scareware fix. */
  guard: boolean;
  /** Player closed every pop-up on the ads screen. */
  adsCleared: boolean;
  /** Paid for Privacy+ (the opt-out from data sharing). */
  privacyPlus: boolean | null;
}

export interface Choice {
  id: string;
  label: string;
  /** Small helper text under the label (often a quiet warning). */
  sub?: string;
  to: ScreenId;
  /** Visual weight. Dark patterns make the "bad" option loud and the "good" one quiet. */
  style: 'cta' | 'alt' | 'subtle';
  effects?: Partial<Flags>;
  /** Short past-tense summary used in the recap, e.g. "Allowed all data". */
  recap: string;
  /** Choice is disabled until the predicate is true. */
  lockedUnless?: { test: (f: Flags) => boolean; note: string };
  /** Start a fresh playthrough when chosen. */
  restart?: boolean;
}

export interface Screen {
  id: ScreenId;
  /** Short label for the recap and the script document. */
  step: string;
  level: Level;
  theme?: 'reveal';
  panel: PanelKind;
  /** Heading inside the in-app window. */
  title: (f: Flags) => string;
  /** Narration, shown outside the app window. */
  story: (f: Flags) => string[];
  /** Words the app itself says (the brand voice). */
  appLines?: (f: Flags) => string[];
  choices: Choice[];
  /** Dark pattern used on this screen, revealed at the end. */
  trick?: { name: string; text: string };
  /** Planned media, used for the outline in the script document. */
  media: string[];
  endingName?: string;
}

export interface TrailEntry {
  screen: ScreenId;
  choiceId: string;
  recap: string;
}

export interface GameState {
  screen: ScreenId;
  flags: Flags;
  trail: TrailEntry[];
  visited: ScreenId[];
  /** Endings found this session (kept in memory only, never stored). */
  endingsSeen: ScreenId[];
}
