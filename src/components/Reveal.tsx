import { useEffect, useState } from 'react';
import type { ComponentType, Ref } from 'react';
import type { PanelProps } from './Panels';
import { ORIENTATION, REAL_CASES, SOURCES } from '../story/content';
import { SCREENS } from '../story/screens';
import { ArgusEye, LawPillars, NeuralLeak, RevealField, RevealSignal, TermsButton } from './Illustrations';

const CHAPTERS = [
  { id: 'rv-path', label: 'Your path' },
  { id: 'rv-tricks', label: 'Tricks' },
  { id: 'rv-real', label: 'What’s real' },
  { id: 'rv-orient', label: 'Where I land' },
  { id: 'rv-next', label: 'What next' },
  { id: 'rv-src', label: 'Sources' },
] as const;

const CASE_ART: Record<string, ComponentType> = {
  argus: ArgusEye,
  namedrop: TermsButton,
  neurotech: NeuralLeak,
  laws: LawPillars,
};

const NEXT_STEPS = [
  { n: '01', text: 'Ask who owns the device, who sees the data, and what happens if the company disappears.' },
  { n: '02', text: 'Look up whether your state protects neural data. A handful of states do, so check yours.' },
  { n: '03', text: 'Tell one friend about this. Almost nobody has read the terms they agreed to.' },
];

function motionOff(calm: boolean) {
  return calm || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Scroll-linked drift. Disabled in calm mode and when the device asks for less motion. */
function useParallax(calm: boolean) {
  const [root, setRoot] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root || motionOff(calm)) {
      root?.style.removeProperty('--py');
      root?.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        el.style.transform = '';
      });
      return;
    }
    let raf = 0;
    const apply = () => {
      raf = 0;
      root.style.setProperty('--py', String(window.scrollY));
      const mid = window.innerHeight / 2;
      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const rect = el.getBoundingClientRect();
        const raw = (rect.top + rect.height / 2 - mid) * -0.06;
        const shift = Math.max(-36, Math.min(36, raw));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [calm, root]);

  return setRoot;
}

export function RevealPanel({ state, dispatch, calm, headingRef }: PanelProps & { headingRef: Ref<HTMLHeadingElement> }) {
  const setRoot = useParallax(calm);
  const [openTrick, setOpenTrick] = useState<string | null>(null);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [active, setActive] = useState<string>(CHAPTERS[0].id);

  const screen = SCREENS.reveal;
  const steps = state.trail.filter((t) => t.choiceId !== 'begin');
  const tricks = state.visited.map((id) => SCREENS[id]).filter((s) => s.trick);
  const again = screen.choices[0];

  useEffect(() => {
    const nodes = CHAPTERS.map((c) => document.getElementById(c.id)).filter((n): n is HTMLElement => !!n);
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.15, 0.4, 0.7] },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const jump = (id: string) => {
    if (id === 'rv-src') setSourcesOpen(true);
    const behavior = motionOff(calm) ? 'auto' : 'smooth';
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior, block: 'start' });
    });
  };

  return (
    <div className="reveal-wrap" ref={setRoot}>
      <RevealField />
      <div className="reveal-sheet">
        <nav className="reveal-nav" aria-label="On this page">
          {CHAPTERS.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              aria-current={active === c.id ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                jump(c.id);
              }}
            >
              {c.label}
            </a>
          ))}
        </nav>

        <header className="reveal-hero">
          <div>
            <p className="reveal-kicker">The reveal</p>
            <h1 id="screen-title" ref={headingRef} tabIndex={-1}>
              {screen.title(state.flags)}
            </h1>
            {screen.story(state.flags).map((p) => (
              <p key={p} className="reveal-lede">
                {p}
              </p>
            ))}
          </div>
          <div className="reveal-hero-art" data-parallax>
            <RevealSignal />
          </div>
        </header>

        <section className="reveal-chapter" id="rv-path" aria-labelledby="rv-path-title">
          <p className="reveal-kicker">01</p>
          <h2 id="rv-path-title">What you agreed to</h2>
          <p className="reveal-intro">Every tap, in the order you made it.</p>
          <ol className="reveal-path">
            {steps.map((t, i) => (
              <li key={`${t.choiceId}-${i}`}>
                <span className="path-num">{i + 1}</span>
                <p>{t.recap}</p>
              </li>
            ))}
          </ol>
          {!state.flags.readTerms && <p className="reveal-aside">You never scrolled to the end of the terms. Almost no one does.</p>}
        </section>

        <section className="reveal-chapter" id="rv-tricks" aria-labelledby="rv-tricks-title">
          <p className="reveal-kicker">02</p>
          <h2 id="rv-tricks-title">Tricks used on you</h2>
          <p className="reveal-intro">Open one. Each card is a design that pushed a choice.</p>
          <ul className="trick-grid">
            {tricks.map((s) => {
              const open = openTrick === s.id;
              return (
                <li key={s.id}>
                  <button className="trick-card" aria-expanded={open} onClick={() => setOpenTrick(open ? null : s.id)}>
                    <span className="trick-name">{s.trick!.name}</span>
                    <span className="trick-body" hidden={!open}>
                      {s.trick!.text}
                    </span>
                    <span className="trick-hint">{open ? 'Close' : 'Open'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="reveal-chapter" id="rv-real" aria-labelledby="rv-real-title">
          <p className="reveal-kicker">03</p>
          <h2 id="rv-real-title">What is real</h2>
          <p className="reveal-intro">Four things in the story that are not fiction. Scroll them one at a time.</p>
          <div className="reveal-cases">
            {REAL_CASES.map((c, i) => {
              const Art = CASE_ART[c.id];
              return (
                <article key={c.id} className="reveal-case">
                  <div className="reveal-case-art" data-parallax>
                    {Art ? <Art /> : null}
                  </div>
                  <div className="reveal-case-copy">
                    <p className="case-label">
                      {String(i + 1).padStart(2, '0')} — {c.label}
                    </p>
                    <h3>{c.headline}</h3>
                    <p>{c.body}</p>
                    <p className="fine">Source: {c.source}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="reveal-chapter" id="rv-orient" aria-labelledby="rv-orient-title">
          <p className="reveal-kicker">04</p>
          <h2 id="rv-orient-title">Where I land</h2>
          <div className="stance">
            {ORIENTATION.map((o) => (
              <article key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="reveal-chapter" id="rv-next" aria-labelledby="rv-next-title">
          <p className="reveal-kicker">05</p>
          <h2 id="rv-next-title">Before you agree to anything attached to your body</h2>
          <ul className="next-grid">
            {NEXT_STEPS.map((step) => (
              <li key={step.n} className="next-card">
                <span>{step.n}</span>
                <p>{step.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="reveal-chapter reveal-chapter-last" id="rv-src" aria-labelledby="rv-src-title">
          <details
            className="reveal-sources"
            open={sourcesOpen}
            onToggle={(e) => setSourcesOpen((e.currentTarget as HTMLDetailsElement).open)}
          >
            <summary id="rv-src-title">Sources</summary>
            <ul>
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.title}
                  </a>
                  <span className="fine">{s.detail}</span>
                </li>
              ))}
            </ul>
          </details>
          <p className="fine reveal-disclaimer">
            CortexOS, Nexus Holdings, and every partner, testimonial, and student in the story are fictional. This is a student project for a class on the
            ethics of human enhancement technologies.
          </p>
          <div className="choice choice-cta reveal-again">
            <button className="btn" onClick={() => dispatch({ type: 'choose', choice: again })}>
              {again.label}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
