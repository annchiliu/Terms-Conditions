// All artwork is inline SVG so the project has no external image dependencies.
// Decorative pieces are aria-hidden; meaningful ones carry role="img" and an aria-label (alt text).

export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="CortexOS logo">
      <rect width="64" height="64" rx="14" fill="var(--accent)" />
      <path d="M42 20a16 16 0 1 0 0 24" fill="none" stroke="var(--on-accent)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="46" cy="32" r="4" fill="var(--on-accent)" />
    </svg>
  );
}

export function HeroHead() {
  return (
    <svg className="hero-art" viewBox="0 0 320 200" role="img" aria-label="Illustration of a smiling student's head with a small glowing chip and signal waves, advertising the CortexOS implant">
      <defs>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd9b8" />
          <stop offset="1" stopColor="#f1b88c" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" rx="16" fill="var(--art-bg)" />
      <circle cx="250" cy="40" r="60" fill="var(--art-blob)" opacity="0.6" />
      <circle cx="60" cy="170" r="50" fill="var(--art-blob)" opacity="0.5" />
      {/* shoulders */}
      <path d="M70 200c0-36 34-52 82-52h32c48 0 82 16 82 52z" fill="var(--accent)" opacity="0.85" />
      {/* head */}
      <path d="M118 150c-6-30-8-50-2-70 6-24 28-40 52-40 28 0 48 20 48 46 0 14-4 22-10 30-4 6-4 12-4 20v14z" fill="url(#skin)" />
      {/* hair */}
      <path d="M116 88c2-30 24-50 52-50 26 0 46 14 50 36-14-6-26-10-44-8-20 2-36 12-58 22z" fill="#2b2118" />
      {/* eye + smile */}
      <circle cx="196" cy="96" r="4" fill="#2b2118" />
      <path d="M186 118c8 8 20 8 28 0" fill="none" stroke="#2b2118" strokeWidth="3.5" strokeLinecap="round" />
      {/* chip */}
      <rect x="150" y="62" width="26" height="26" rx="6" fill="var(--accent)" stroke="#fff" strokeWidth="3" />
      <circle cx="163" cy="75" r="4" fill="#fff" />
      {/* signal arcs */}
      <path d="M186 58c10-6 22-6 32 0" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <path d="M192 44c14-9 32-9 46 0" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      <path d="M198 30c18-12 42-12 60 0" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

export function Avatar({ name, color }: { name: string; color: string }) {
  return (
    <span className="avatar" style={{ background: color }} aria-hidden="true">
      {name.slice(0, 1)}
    </span>
  );
}

export function RevealField() {
  return (
    <svg className="reveal-field" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="var(--accent)" strokeLinecap="round">
        <path d="M-20 180c160-80 280-80 440 0s280 80 440 0 280-80 440 0" strokeWidth="1.5" opacity="0.35" />
        <path d="M-20 260c160-90 280-90 440 0s280 90 440 0 280-90 440 0" strokeWidth="1.5" opacity="0.2" />
        <path d="M-20 340c180-70 300-70 460 0s280 70 460 0 260-70 420 0" strokeWidth="1.5" opacity="0.14" />
      </g>
      <g fill="var(--accent)">
        <circle cx="180" cy="150" r="3" opacity="0.5" />
        <circle cx="420" cy="230" r="2.5" opacity="0.35" />
        <circle cx="760" cy="140" r="3.5" opacity="0.4" />
        <circle cx="980" cy="280" r="2.5" opacity="0.3" />
        <circle cx="640" cy="360" r="2" opacity="0.25" />
      </g>
    </svg>
  );
}

export function RevealSignal() {
  return (
    <svg viewBox="0 0 360 280" role="img" aria-label="A small chip on the side of a head, with signal arcs that fade and then break">
      <rect width="360" height="280" rx="24" fill="var(--tint)" />
      <circle cx="250" cy="48" r="70" fill="var(--accent)" opacity="0.12" />
      <path d="M78 250c8-70 48-108 108-108 18 0 34 6 48 16" fill="none" stroke="var(--muted)" strokeWidth="10" strokeLinecap="round" opacity="0.45" />
      <circle cx="168" cy="128" r="46" fill="var(--surface)" stroke="var(--border)" strokeWidth="3" />
      <path d="M140 112c8-22 22-32 40-32 16 0 28 10 32 24" fill="none" stroke="var(--text)" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      <rect x="196" y="96" width="28" height="22" rx="5" fill="var(--accent)" />
      <circle cx="210" cy="107" r="3" fill="var(--on-accent)" />
      <path d="M236 92c16-10 36-10 52 0" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
      <path d="M246 74c22-14 50-14 74 0" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
      <path d="M258 56c26-16 62-16 90 0" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" opacity="0.25" />
      <path d="M300 48l18 16" stroke="var(--text)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function ArgusEye() {
  return (
    <svg viewBox="0 0 360 280" role="img" aria-label="A stylized bionic eye with a crack through the lens and the signal gone dark">
      <rect width="360" height="280" rx="24" fill="var(--tint)" />
      <ellipse cx="180" cy="146" rx="120" ry="68" fill="var(--surface)" stroke="var(--accent)" strokeWidth="3" />
      <ellipse cx="180" cy="146" rx="78" ry="44" fill="none" stroke="var(--border)" strokeWidth="2" />
      <circle cx="180" cy="146" r="28" fill="#10151f" />
      <circle cx="180" cy="146" r="10" fill="var(--accent)" opacity="0.85" />
      <path d="M108 96l46 58-22 36" fill="none" stroke="var(--text)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M64 70c18 8 28 8 40 0" fill="none" stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d="M258 78c16-14 34-14 52 0" fill="none" stroke="var(--muted)" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <circle cx="286" cy="64" r="4" fill="var(--muted)" opacity="0.4" />
    </svg>
  );
}

export function TermsButton() {
  return (
    <svg viewBox="0 0 360 280" role="img" aria-label="A tall contract reduced to rows of unread lines and one oversized Agree button">
      <rect width="360" height="280" rx="24" fill="var(--tint)" />
      <rect x="78" y="28" width="204" height="224" rx="12" fill="var(--surface)" stroke="var(--border)" />
      <g stroke="var(--border)" strokeWidth="4" strokeLinecap="round">
        <path d="M100 58h150" />
        <path d="M100 78h132" opacity="0.7" />
        <path d="M100 98h144" opacity="0.55" />
        <path d="M100 118h120" opacity="0.4" />
        <path d="M100 138h138" opacity="0.3" />
      </g>
      <rect x="100" y="176" width="160" height="48" rx="10" fill="var(--accent)" />
      <text x="180" y="207" textAnchor="middle" fill="var(--on-accent)" fontFamily="system-ui, sans-serif" fontSize="18" fontWeight="700">
        AGREE
      </text>
    </svg>
  );
}

export function NeuralLeak() {
  return (
    <svg viewBox="0 0 360 280" role="img" aria-label="A head in profile with streams of data leaving the brain toward blank company marks">
      <rect width="360" height="280" rx="24" fill="var(--tint)" />
      <path d="M86 214c6-78 40-124 96-124 22 0 40 12 52 28 8 10 10 20 10 32v18c18 8 30 28 30 52" fill="var(--surface)" stroke="var(--text)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M168 118c28-6 52 8 60 28" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M214 132c36-20 70-16 96 6" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
      <path d="M210 156c40-6 74 4 102 24" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <path d="M206 180c38 6 70 22 96 46" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      <rect x="292" y="112" width="28" height="20" rx="4" fill="var(--surface)" stroke="var(--accent)" />
      <rect x="300" y="168" width="28" height="20" rx="4" fill="var(--surface)" stroke="var(--accent)" />
      <rect x="286" y="214" width="28" height="20" rx="4" fill="var(--surface)" stroke="var(--accent)" />
    </svg>
  );
}

export function LawPillars() {
  return (
    <svg viewBox="0 0 360 280" role="img" aria-label="Four legal documents standing in a row, only the first one stamped as signed">
      <rect width="360" height="280" rx="24" fill="var(--tint)" />
      <g>
        <rect x="46" y="58" width="58" height="150" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="3" />
        <circle cx="75" cy="168" r="14" fill="var(--accent)" />
        <path d="M68 168l5 5 10-12" fill="none" stroke="var(--on-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="116" y="78" width="58" height="130" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="3" />
        <rect x="186" y="96" width="58" height="112" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="3" />
        <rect x="256" y="112" width="58" height="96" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="3" />
      </g>
      <g stroke="var(--border)" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        <path d="M128 108h34" />
        <path d="M128 124h28" />
        <path d="M198 126h34" />
        <path d="M198 142h26" />
        <path d="M268 142h34" />
        <path d="M268 158h24" />
      </g>
    </svg>
  );
}

export function BrokenSignal() {
  return (
    <svg className="mini-art" viewBox="0 0 120 80" role="img" aria-label="A signal icon with a crack through it, showing the connection is lost">
      <path d="M18 56c12-22 72-22 84 0" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
      <path d="M34 60c8-12 44-12 52 0" fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      <circle cx="60" cy="66" r="5" fill="var(--accent)" />
      <path d="M70 10 58 34l14 6-12 24" fill="none" stroke="var(--text)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
