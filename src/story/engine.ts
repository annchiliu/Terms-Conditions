import type { Choice, GameState, ScreenId } from '../types';
import { DEFAULT_FLAGS, ENDINGS, SCREENS } from './screens';

export type Action =
  | { type: 'choose'; choice: Choice }
  | { type: 'setName'; name: string }
  | { type: 'readTerms' }
  | { type: 'adsCleared' };

export function initialState(): GameState {
  return { screen: 'intro', flags: { ...DEFAULT_FLAGS }, trail: [], visited: ['intro'], endingsSeen: [] };
}

export function isLocked(choice: Choice, flags: GameState['flags']): boolean {
  return !!choice.lockedUnless && !choice.lockedUnless.test(flags);
}

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'setName':
      return { ...state, flags: { ...state.flags, name: action.name } };
    case 'readTerms':
      return state.flags.readTerms ? state : { ...state, flags: { ...state.flags, readTerms: true } };
    case 'adsCleared':
      return state.flags.adsCleared ? state : { ...state, flags: { ...state.flags, adsCleared: true } };
    case 'choose': {
      const { choice } = action;
      if (isLocked(choice, state.flags)) return state;
      if (choice.restart) {
        return { ...initialState(), endingsSeen: state.endingsSeen };
      }
      const flags = { ...state.flags, ...choice.effects };
      const next: ScreenId = choice.to;
      const endingsSeen = ENDINGS.includes(next) && !state.endingsSeen.includes(next) ? [...state.endingsSeen, next] : state.endingsSeen;
      return {
        screen: next,
        flags,
        trail: [...state.trail, { screen: state.screen, choiceId: choice.id, recap: choice.recap }],
        visited: state.visited.includes(next) ? state.visited : [...state.visited, next],
        endingsSeen,
      };
    }
  }
}

/** Resolve a screen id to its definition. */
export const getScreen = (id: ScreenId) => SCREENS[id];
