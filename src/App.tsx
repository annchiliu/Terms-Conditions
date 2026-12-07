import { useEffect, useReducer, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import type { PanelKind } from './types';
import { initialState, isLocked, reducer } from './story/engine';
import { SCREENS } from './story/screens';
import { Logo } from './components/Illustrations';
import { Toasts } from './components/Toasts';
import {
  EndingPanel,
  OfferPanel,
  PartnersPanel,
  PaywallPanel,
  PermissionsPanel,
  PopupsPanel,
  StatsPanel,
  SunsetPanel,
  TimelinePanel,
  TitlePanel,
  UpdateTermsPanel,
  type PanelProps,
} from './components/Panels';
import { RevealPanel } from './components/Reveal';

const PANELS: Record<Exclude<PanelKind, 'reveal'>, ComponentType<PanelProps>> = {
  title: TitlePanel,
  offer: OfferPanel,
  permissions: PermissionsPanel,
  stats: StatsPanel,
  terms: UpdateTermsPanel,
  paywall: PaywallPanel,
  popups: PopupsPanel,
  partners: PartnersPanel,
  sunset: SunsetPanel,
  timeline: TimelinePanel,
  ending: EndingPanel,
};

const STATUS: Record<number, string> = {
  0: 'Connected',
  1: 'Learning you...',
  2: 'Update available',
  3: 'Trial ended',
  4: '3 threats detected',
  5: 'Connection unstable',
};

const TICKER = 'UPGRADE NOW  •  LIMITED TIME OFFER  •  YOUR FOCUS IS DROPPING  •  3 FRIENDS ARE USING PRO  •  ';

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const [calm, setCalm] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  const screen = SCREENS[state.screen];
  const Panel = screen.panel === 'reveal' ? null : PANELS[screen.panel];
  const isReveal = screen.theme === 'reveal';
  const showChaos = screen.level >= 2 && !isReveal && screen.panel !== 'ending' && screen.panel !== 'timeline';

  // Move focus to the new heading and update the tab title on every screen change.
  useEffect(() => {
    document.title = `${screen.title(state.flags)} | Terms & Conditions`;
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.screen]);

  return (
    <div className="app" data-level={screen.level} data-theme={isReveal ? 'reveal' : 'app'} data-calm={calm}>
      <a className="skip" href="#main">
        Skip to story
      </a>

      {showChaos && screen.level >= 4 && (
        <div className="ticker" aria-hidden="true">
          <span>{TICKER.repeat(4)}</span>
        </div>
      )}

      <header className="topbar">
        <p className="topbar-title">Terms &amp; Conditions</p>
        <div className="topbar-actions">
          <button className="switch" role="switch" aria-checked={calm} onClick={() => setCalm((c) => !c)}>
            <span className="switch-track" aria-hidden="true">
              <span className="switch-thumb" />
            </span>
            Calm mode
          </button>
          {state.screen !== 'intro' && (
            <button className="link-btn" onClick={() => dispatch({ type: 'choose', choice: { id: 'restart', label: '', to: 'intro', style: 'subtle', recap: '', restart: true } })}>
              Restart
            </button>
          )}
        </div>
      </header>

      <main id="main" className={isReveal ? 'stage stage-reveal' : 'stage'}>
        {isReveal ? (
          <RevealPanel state={state} dispatch={dispatch} calm={calm} headingRef={headingRef} />
        ) : (
          <>
            <div className="story" aria-label="Story">
              {screen.story(state.flags).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <section className="window" aria-labelledby="screen-title">
              <div className="window-bar">
                <span className="brand">
                  <Logo size={24} />
                  <span>CortexOS</span>
                </span>
                <span className="status">{STATUS[screen.level]}</span>
              </div>

              <div className="window-body">
                <h1 id="screen-title" ref={headingRef} tabIndex={-1}>
                  {screen.title(state.flags)}
                </h1>
                {screen.appLines?.(state.flags).map((l, i) => (
                  <p key={i} className="app-line">
                    {l}
                  </p>
                ))}

                {Panel && <Panel state={state} dispatch={dispatch} calm={calm} />}

                <div className="choices">
                  {screen.choices.map((c) => {
                    const locked = isLocked(c, state.flags);
                    const noteId = `note-${c.id}`;
                    const note = locked ? c.lockedUnless!.note : c.sub;
                    return (
                      <div key={c.id} className={`choice choice-${c.style}`}>
                        <button
                          className="btn"
                          aria-disabled={locked}
                          aria-describedby={note ? noteId : undefined}
                          onClick={() => !locked && dispatch({ type: 'choose', choice: c })}
                        >
                          {c.label}
                        </button>
                        {note && (
                          <p id={noteId} className="choice-note">
                            {note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {showChaos && !calm && <Toasts level={screen.level} screenKey={state.screen} />}
      {showChaos && calm && screen.level >= 2 && (
        <p className="calm-note" role="note">
          Calm mode is on: pop-ups and flashing effects are turned off.
        </p>
      )}

      <footer className="footer">
        <p>Fictional story. Not medical or legal advice. A few sources are named along the way, and the full list is on the final screen.</p>
      </footer>
    </div>
  );
}
