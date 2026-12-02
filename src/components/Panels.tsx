import { useEffect, useRef, useState } from 'react';
import type { Dispatch } from 'react';
import type { GameState } from '../types';
import type { Action } from '../story/engine';
import {
  PARTNERS,
  POPUPS,
  TERMS_V1,
  TERMS_V2,
  TESTIMONIALS,
  partnerCount,
  type Clause,
} from '../story/content';
import { ENDINGS, SCREENS } from '../story/screens';
import { Avatar, BrokenSignal, HeroHead } from './Illustrations';

export interface PanelProps {
  state: GameState;
  dispatch: Dispatch<Action>;
  calm: boolean;
}

/* ------------------------------------------------------------------ */
/* Title                                                               */
/* ------------------------------------------------------------------ */
export function TitlePanel({ state, dispatch }: PanelProps) {
  return (
    <div className="panel">
      <label className="field" htmlFor="name-input">
        <span>What should CortexOS call you? (optional)</span>
        <input
          id="name-input"
          type="text"
          maxLength={20}
          autoComplete="off"
          placeholder="Jordan"
          value={state.flags.name}
          onChange={(e) => dispatch({ type: 'setName', name: e.target.value })}
        />
      </label>
      <p className="fine">
        This site collects nothing. Your name and your choices stay in your browser and disappear when you close the tab.
        Which, as you will see, is more than the app in this story can say.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Terms excerpt (scroll to the end = "read it")                        */
/* ------------------------------------------------------------------ */
function TermsBox({ clauses, version, onRead, read }: { clauses: Clause[]; version: string; onRead: () => void; read: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(false);

  const check = () => {
    const el = ref.current;
    if (!el || reached) return;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 6) {
      setReached(true);
      onRead();
    }
  };

  return (
    <div className="terms-wrap">
      <div className="terms-head">
        <strong>Terms of Service {version}</strong>
        <span className="fine">Excerpt of 47 pages</span>
      </div>
      <div
        className="terms-scroll"
        ref={ref}
        onScroll={check}
        tabIndex={0}
        role="region"
        aria-label={`Terms of Service ${version}, scrollable excerpt`}
      >
        <ol className="clauses">
          {clauses.map((c) => (
            <li key={c.num}>
              <span className="clause-num">{c.num}</span>
              <span>
                <strong>{c.title}.</strong> {c.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p className="fine terms-note" aria-live="polite">
        {reached || read ? 'You reached the end of this excerpt.' : 'Scroll to read. Most people tap Agree.'}
      </p>
    </div>
  );
}

export function OfferPanel({ state, dispatch }: PanelProps) {
  return (
    <div className="panel">
      <HeroHead />
      <ul className="testimonials" aria-label="Student testimonials (fictional)">
        {TESTIMONIALS.map((t) => (
          <li key={t.name} className="testimonial">
            <Avatar name={t.name} color={t.color} />
            <div>
              <p>"{t.quote}"</p>
              <p className="fine">
                {t.name}, {t.age}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <TermsBox clauses={TERMS_V1} version="v1.0" read={state.flags.readTerms} onRead={() => dispatch({ type: 'readTerms' })} />
    </div>
  );
}

export function UpdateTermsPanel({ state, dispatch }: PanelProps) {
  return (
    <div className="panel">
      {state.flags.nagged && (
        <p className="banner" role="note">
          Final reminder: Memory Boost expires in 3 hours.
        </p>
      )}
      <TermsBox clauses={TERMS_V2} version="v2.0" read={state.flags.readTerms} onRead={() => dispatch({ type: 'readTerms' })} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Permissions                                                          */
/* ------------------------------------------------------------------ */
const PERMISSIONS: { label: string; essential: boolean }[] = [
  { label: 'Focus and attention patterns', essential: true },
  { label: 'Sleep cycles', essential: true },
  { label: 'Mood signals', essential: false },
  { label: 'Memory recall', essential: false },
  { label: 'Location and daily routines', essential: false },
];

export function PermissionsPanel() {
  return (
    <div className="panel">
      <ul className="perms" aria-label="Data CortexOS can learn from">
        {PERMISSIONS.map((p) => (
          <li key={p.label}>
            <span className="check" aria-hidden="true">✓</span>
            <span>{p.label}</span>
            {p.essential && <span className="chip">Essential</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Week 3 stats                                                         */
/* ------------------------------------------------------------------ */
export function StatsPanel() {
  const tiles = [
    { big: '+23%', small: 'Focus score' },
    { big: '+1h 20m', small: 'Sleep per night' },
    { big: '21 days', small: 'Study streak' },
  ];
  return (
    <div className="panel">
      <ul className="tiles" aria-label="Your CortexOS results">
        {tiles.map((t) => (
          <li key={t.small} className="tile">
            <span className="tile-big">{t.big}</span>
            <span className="tile-small">{t.small}</span>
          </li>
        ))}
      </ul>
      <p className="fine">61% of your grade now uses CortexOS.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Paywall                                                              */
/* ------------------------------------------------------------------ */
function Countdown({ calm }: { calm: boolean }) {
  const [secs, setSecs] = useState(3 * 3600 - 19);
  useEffect(() => {
    if (calm) return;
    const t = setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [calm]);
  if (calm) return <span>Offer ends tonight.</span>;
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return <span>Offer ends in {`${pad(h)}:${pad(m)}:${pad(s)}`}</span>;
}

export function PaywallPanel({ calm }: PanelProps) {
  return (
    <div className="panel">
      <div className="plans">
        <div className="plan">
          <h3>Basic</h3>
          <p className="price">Free</p>
          <ul>
            <li>Ads every 20 minutes</li>
            <li>Reduced focus tracking</li>
            <li>No Memory Boost</li>
          </ul>
        </div>
        <div className="plan plan-pro">
          <h3>Focus Pro</h3>
          <p className="price">$14.99<span>/mo</span></p>
          <ul>
            <li>No ads</li>
            <li>Memory Boost</li>
            <li>Priority support</li>
          </ul>
        </div>
      </div>
      <p className="urgent">
        <Countdown calm={calm} />
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pop-up field (whack-a-mole)                                          */
/* ------------------------------------------------------------------ */
interface PopupItem {
  id: string;
  kind: 'virus' | 'ad';
  title: string;
  body: string;
}

export function PopupsPanel({ dispatch, calm }: PanelProps) {
  const [popups, setPopups] = useState<PopupItem[]>(() => POPUPS.map((p) => ({ ...p })));
  const [spawned, setSpawned] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (popups.length === 0) dispatch({ type: 'adsCleared' });
  }, [popups, dispatch]);

  const close = (id: string) => {
    const rest = popups.filter((p) => p.id !== id);
    if (id === 'virus' && !spawned) {
      setSpawned(true);
      setMessage('Closing the alert opened 2 more pop-ups.');
      setPopups([
        ...rest,
        { id: 'ad4', kind: 'ad', title: 'You closed that? Big mistake.', body: 'Claim your free CortexGuard scan.' },
        { id: 'ad5', kind: 'ad', title: 'Limited time', body: 'Focus Pro is 20% off for the next 5 minutes.' },
      ]);
    } else {
      setMessage(rest.length === 0 ? 'All pop-ups closed.' : '');
      setPopups(rest);
    }
  };

  return (
    <div className="panel">
      <div className="popup-field" data-calm={calm}>
        {popups.map((p, i) => (
          <div key={p.id} className={`popup popup-${p.kind}`} style={calm ? undefined : { transform: `rotate(${((i % 3) - 1) * 1.4}deg)` }}>
            <button className="popup-x" onClick={() => close(p.id)} aria-label={`Close pop-up: ${p.title}`}>
              ×
            </button>
            <strong>{p.title}</strong>
            <p>{p.body}</p>
          </div>
        ))}
        {popups.length === 0 && <p className="fine">Quiet. For now.</p>}
      </div>
      <p className="fine" role="status" aria-live="polite">
        {message || `${popups.length} pop-up${popups.length === 1 ? '' : 's'} open.`}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Partners                                                             */
/* ------------------------------------------------------------------ */
export function PartnersPanel({ state }: PanelProps) {
  const n = partnerCount(state.flags.data, state.flags.updated);
  return (
    <div className="panel">
      <p className="partner-count">
        <strong>{n}</strong> partners received your data
      </p>
      <ul className="partners" aria-label="Partners that received your data">
        {PARTNERS.slice(0, n).map((p) => (
          <li key={p.name}>
            <strong>{p.name}</strong>
            <span>{p.got}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sunset email                                                         */
/* ------------------------------------------------------------------ */
export function SunsetPanel() {
  return (
    <div className="panel">
      <BrokenSignal />
      <article className="email" aria-label="Email from the CortexOS team">
        <p className="email-meta">From: The CortexOS Team &nbsp;|&nbsp; 6:02 AM</p>
        <p className="email-subject">Big news: we're evolving!!</p>
        <p>
          After an incredible journey, CortexOS is joining our partners at Nexus Holdings. As part of this exciting
          transition, the CortexOS Service and all software updates, security patches, and repair services will end in{' '}
          <strong>30 days</strong>.
        </p>
        <p>Your Device will keep running in Legacy Mode for as long as the hardware allows. We are unable to offer removal.</p>
        <p>THANK YOU FOR BEING PART OF THE FAMILY.</p>
      </article>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Opt-out timeline                                                     */
/* ------------------------------------------------------------------ */
export function TimelinePanel(props: PanelProps) {
  const items = [
    { when: 'Week 3', text: 'Update 2.0 arrives. Accept new terms, or your device goes into Safe Mode.' },
    { when: 'Month 2', text: 'The free trial ends. Memory Boost costs $14.99 a month.' },
    { when: 'Month 3', text: 'Ads begin, along with a fake virus alert and an "easy fix" that wants your messages.' },
    { when: 'Month 7', text: 'An upbeat email: the company has been "acquired," and support ends in 30 days.' },
  ];
  return (
    <div className="panel">
      <ol className="timeline" aria-label="Maya's notices">
        {items.map((i) => (
          <li key={i.when}>
            <span className="when">{i.when}</span>
            <span>{i.text}</span>
          </li>
        ))}
      </ol>
      <EndingPanel {...props} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ending progress                                                      */
/* ------------------------------------------------------------------ */
export function EndingPanel({ state }: PanelProps) {
  return (
    <div className="panel">
      <p className="fine">
        Endings found: <strong>{state.endingsSeen.length} of {ENDINGS.length}</strong>
      </p>
      <ul className="endings" aria-label="Endings">
        {ENDINGS.map((id) => {
          const seen = state.endingsSeen.includes(id);
          return (
            <li key={id} className={seen ? 'seen' : ''}>
              <span aria-hidden="true">{seen ? '●' : '○'}</span> {seen ? SCREENS[id].endingName : 'Not found yet'}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

