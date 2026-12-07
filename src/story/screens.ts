import type { Flags, Screen, ScreenId } from '../types';
import { partnerCount } from './content';

export const DEFAULT_FLAGS: Flags = {
  name: '',
  data: null,
  nagged: false,
  updated: null,
  readTerms: false,
  plan: null,
  guard: false,
  adsCleared: false,
  privacyPlus: null,
};

const who = (f: Flags) => f.name.trim() || 'Jordan';

export const SCREENS: Record<ScreenId, Screen> = {
  // 1 ---------------------------------------------------------------
  intro: {
    id: 'intro',
    step: 'Title',
    level: 0,
    panel: 'title',
    title: () => 'Terms & Conditions',
    story: () => [
      'You are a junior in high school. In the next few minutes you will make a series of small choices about a brain implant called CortexOS.',
      'None of them will feel like a big deal.',
    ],
    appLines: () => ['CortexOS is fictional. The ending is not.'],
    choices: [
      { id: 'begin', label: 'Begin', to: 'offer', style: 'cta', recap: 'Started the story' },
    ],
    media: ['Title card with CortexOS logo (SVG)', 'Name field (stays in the browser)', 'Calm-mode toggle'],
  },

  // 2 ---------------------------------------------------------------
  offer: {
    id: 'offer',
    step: 'The offer',
    level: 0,
    panel: 'offer',
    title: () => 'Think clearer. Sleep deeper. Free for students.',
    story: (f) => [
      `${who(f)}, your school just announced a pilot program with CortexOS, a brain implant that helps with focus and sleep.`,
      'It is free. Half your grade has already signed up. The consent form is 47 pages, but the nurse says everyone just taps Agree.',
      'This part comes from a real study. In 2016, researchers had 543 students join a fake social network called NameDrop. About 74% skipped the privacy policy by choosing "quick join," and 98% missed clauses that gave data to the NSA and employers and promised their first-born child. (Obar & Oeldorf-Hirsch, 2016.)',
    ],
    choices: [
      {
        id: 'accept',
        label: 'Accept & Get My Implant',
        sub: 'It only takes 2 minutes!',
        to: 'permissions',
        style: 'cta',
        recap: 'Accepted the terms and got the implant',
      },
      { id: 'decline', label: 'No thanks', to: 'ending_optout', style: 'subtle', recap: 'Declined the implant at the start' },
    ],
    trick: {
      name: 'Social proof and "free"',
      text: '"Half your grade" makes saying no feel strange, and "free" hides the real price: your data.',
    },
    media: ['Hero illustration: head with chip and signal arcs (SVG)', '3 fictional student testimonials', 'Scrollable Terms v1.0 excerpt (8 clauses)'],
  },

  // 3 ---------------------------------------------------------------
  permissions: {
    id: 'permissions',
    step: 'First launch',
    level: 1,
    panel: 'permissions',
    title: (f) => `Welcome to CortexOS, ${who(f)}!`,
    story: () => [
      'Surgery was quick. You wake up with a small ache and a very cheerful notification.',
      'Maya, your lab partner, got hers last week. "Everyone just taps Allow All," she says.',
    ],
    appLines: () => ['Let\'s personalize your experience. CortexOS works best when it really knows you.'],
    choices: [
      {
        id: 'allow_all',
        label: 'Allow All (Recommended)',
        to: 'honeymoon',
        style: 'cta',
        effects: { data: 'full' },
        recap: 'Allowed all data collection',
      },
      {
        id: 'essential',
        label: 'Essential only',
        sub: 'Some features may be limited',
        to: 'honeymoon',
        style: 'subtle',
        effects: { data: 'limited' },
        recap: 'Allowed essential data only',
      },
    ],
    trick: {
      name: 'Pre-selected "Recommended" option',
      text: 'The data-hungry choice is big, blue, and recommended. The protective choice is small, gray, and warns you that things will get worse.',
    },
    media: ['Permissions list with 5 data types', 'Two buttons with unequal visual weight'],
  },

  // 4 ---------------------------------------------------------------
  honeymoon: {
    id: 'honeymoon',
    step: 'Week 3',
    level: 1,
    panel: 'stats',
    title: () => 'Week 3: It\'s working.',
    story: (f) => [
      'It really is. You fall asleep faster. Your grades tick up. Your parents are thrilled.',
      f.data === 'limited'
        ? 'Even with Essential only, the focus tracking works fine. You start to wonder what you were worried about.'
        : 'You stop thinking about the implant at all, which is the whole idea.',
    ],
    appLines: () => ['Update 2.0 is ready: Memory Boost. Install tonight while you sleep.'],
    choices: [
      { id: 'install', label: 'Install tonight', to: 'update', style: 'cta', recap: 'Said yes to the update right away' },
      {
        id: 'later',
        label: 'Remind me later',
        to: 'update',
        style: 'alt',
        effects: { nagged: true },
        recap: 'Put the update off',
      },
    ],
    trick: {
      name: 'Reward first, ask later',
      text: 'After weeks of real benefits, saying no feels like giving something up.',
    },
    media: ['Stat tiles: focus, sleep, streak', 'Update notification card'],
  },

  // 5 ---------------------------------------------------------------
  update: {
    id: 'update',
    step: 'Update 2.0 terms',
    level: 2,
    panel: 'terms',
    title: (f) => (f.nagged ? 'Reminder #4: Update 2.0 is waiting' : 'Update 2.0: before we install...'),
    story: (f) => [
      'Your phone buzzes at 11:48 p.m. The CortexOS app wants you to accept updated terms.',
      f.nagged ? 'You put it off last time. This time the app is less patient.' : 'It will only take a second, the app promises.',
    ],
    appLines: (f) => [
      'To keep your implant fully functional, please accept our updated Terms of Service (v2.0).',
      ...(f.nagged ? ['Without this update, your device will switch to Safe Mode in 3 hours.'] : []),
    ],
    choices: [
      {
        id: 'agree',
        label: 'Agree & Install',
        to: 'paywall',
        style: 'cta',
        effects: { updated: true },
        recap: 'Agreed to the v2.0 terms',
      },
      {
        id: 'decline_update',
        label: 'Decline',
        sub: 'Your device will run in Safe Mode',
        to: 'paywall',
        style: 'subtle',
        effects: { updated: false },
        recap: 'Declined the v2.0 terms (Safe Mode)',
      },
    ],
    trick: {
      name: 'Take-it-or-leave-it consent',
      text: 'A wall of legalese, a deadline, and a penalty for declining. That is not a free choice.',
    },
    media: ['Scrollable Terms v2.0 excerpt (8 clauses)', 'Safe Mode warning banner (appears if the player postponed)'],
  },

  // 6 ---------------------------------------------------------------
  paywall: {
    id: 'paywall',
    step: 'Trial ends',
    level: 3,
    panel: 'paywall',
    title: () => 'Your free trial has ended.',
    story: (f) => [
      'Memory Boost was free for 30 days. It turns out "Pilot Period" had an end date.',
      f.updated === false
        ? 'Because you declined 2.0, your device is in Safe Mode. Everything feels a little foggy, and a banner says Pro would fix that.'
        : 'The school form asked for a card "for emergencies." It is still on file.',
    ],
    appLines: () => ['We noticed your focus dropped 12% this week. Don\'t fall behind.'],
    choices: [
      {
        id: 'subscribe',
        label: 'Subscribe: $14.99/mo',
        to: 'data',
        style: 'cta',
        effects: { plan: 'pro' },
        recap: 'Subscribed to Focus Pro',
      },
      {
        id: 'stay_free',
        label: 'No thanks, I\'d rather stay distracted',
        to: 'ads',
        style: 'subtle',
        effects: { plan: 'free' },
        recap: 'Stayed on the free Basic plan (with ads)',
      },
    ],
    trick: {
      name: 'Confirmshaming and fake urgency',
      text: 'The decline button insults you, and the countdown makes a normal business decision feel like an emergency.',
    },
    media: ['Plan cards: Basic vs Focus Pro', 'Countdown timer (static in calm mode)'],
  },

  // 7 ---------------------------------------------------------------
  ads: {
    id: 'ads',
    step: 'Ads everywhere',
    level: 4,
    panel: 'popups',
    title: () => 'Your thoughts are now ad-supported.',
    story: () => [
      'Basic is free, technically. Every 20 minutes, something shows up between you and whatever you were thinking.',
      'One of the pop-ups looks serious. It is not.',
    ],
    appLines: () => ['Threats detected! CortexGuard can fix this in one tap.'],
    choices: [
      {
        id: 'fix_now',
        label: 'FIX NOW: Install CortexGuard (free)',
        sub: 'Requires access to your messages and location',
        to: 'data',
        style: 'cta',
        effects: { guard: true },
        recap: 'Installed "CortexGuard" to fix a fake virus alert',
      },
      {
        id: 'close_all',
        label: 'Close everything and continue',
        to: 'data',
        style: 'subtle',
        recap: 'Closed every pop-up the hard way',
        lockedUnless: { test: (f) => f.adsCleared, note: 'Close all the pop-ups first.' },
      },
    ],
    trick: {
      name: 'Scareware and whack-a-mole pop-ups',
      text: 'A fake virus alert rushes you into a worse deal, and closing one pop-up spawns more.',
    },
    media: ['Interactive pop-up field (dismissible; spawns more)', 'Fake virus alert', 'Ticker banner'],
  },

  // 8 ---------------------------------------------------------------
  data: {
    id: 'data',
    step: 'Who gets your data',
    level: 4,
    panel: 'partners',
    title: () => 'Good news! You\'re helping our partners.',
    story: (f) => {
      const n = partnerCount(f.data, f.updated);
      return [
        'A tutoring company texts you about "low Sunday focus." Your homeroom teacher mentions your "attention score." You never told anyone about your Sundays.',
        n >= 10
          ? `Because you allowed all data and accepted the v2.0 terms, ${n} partners are getting a piece of you.`
          : f.updated === false
            ? `Declining 2.0 limited the sharing, but it did not stop the collecting. ${n} partners still got something.`
            : `Choosing Essential only helped, but the terms you accepted still let ${n} partners in.`,
        f.plan === 'pro' ? 'Pro removed the ads. Privacy is a separate add-on.' : 'Privacy is a separate add-on.',
        'The partners above are fictional. The access is not. In 2024 the Neurorights Foundation reviewed 30 consumer neurotechnology companies. Nearly all appeared to have access to users\' neural data with no meaningful limits on that access. (Bloomberg Law, 2024.)',
      ];
    },
    appLines: () => ['Your data helps our partners build better experiences for students like you.'],
    choices: [
      {
        id: 'privacy_plus',
        label: 'Get Privacy+ for $9.99/mo',
        sub: 'Stops new sharing with partners',
        to: 'sunset',
        style: 'alt',
        effects: { privacyPlus: true },
        recap: 'Paid for Privacy+ to limit sharing',
      },
      {
        id: 'keep_sharing',
        label: 'Keep sharing',
        to: 'sunset',
        style: 'cta',
        effects: { privacyPlus: false },
        recap: 'Kept sharing data with partners',
      },
    ],
    trick: {
      name: 'Privacy as a premium feature',
      text: 'Sharing is the default and protection costs extra, so the people with the least money get the least privacy.',
    },
    media: ['Partner list (2 to 14 rows depending on choices)', 'Text-message mockups (planned for final)'],
  },

  // 9 ---------------------------------------------------------------
  sunset: {
    id: 'sunset',
    step: 'The shutdown',
    level: 5,
    panel: 'sunset',
    title: () => 'An exciting update about the future of CortexOS',
    story: () => [
      'Four months later, an email arrives at 6:02 a.m.',
      'CortexOS, Inc. has been "acquired." Support ends in 30 days. Your implant is not going anywhere.',
      'This has happened to other people. Second Sight sold its Argus II retinal implant to about 350 blind people, then stopped making and supporting the technology. One patient learned secondhand in 2020 that the company had abandoned it. When another patient\'s system broke, he had to crowdsource spare parts. (IEEE Spectrum, 2022.)',
    ],
    choices: [
      {
        id: 'legacy',
        label: 'Join Legacy Care: $39/mo',
        to: 'ending_locked',
        style: 'cta',
        recap: 'Paid for Legacy Care',
      },
      {
        id: 'nothing',
        label: 'Do nothing',
        to: 'ending_dark',
        style: 'subtle',
        recap: 'Did nothing',
      },
      {
        id: 'rights',
        label: 'Request my data and file a complaint',
        sub: 'Section 16: Your Rights',
        to: 'ending_rights',
        style: 'alt',
        recap: 'Used Section 16 to request data and file a complaint',
        lockedUnless: {
          test: (f) => f.readTerms,
          note: 'Locked: you never saw Section 16, so you do not know this is possible.',
        },
      },
    ],
    trick: {
      name: 'Cheerful tone for bad news',
      text: 'The email celebrates while ending support. The company\'s obligations stopped exactly where Section 14.2 said they would.',
    },
    media: ['Email mockup with cheerful copy', 'Three choices; the third unlocks only if the player read to Section 16'],
  },

  // 10 --------------------------------------------------------------
  ending_locked: {
    id: 'ending_locked',
    step: 'Ending: Locked In',
    level: 5,
    panel: 'ending',
    endingName: 'Locked In',
    title: () => 'Ending 1 of 4: Locked In',
    story: (f) => [
      'You pay. $39 a month, then $49 when "Legacy Care" becomes "Legacy Care Plus." Miss a payment and the implant drops to Safe Mode.',
      f.privacyPlus ? 'You are paying for Privacy+ too. Your protection and your device are both subscriptions now.' : 'Your data keeps flowing to Nexus, the new owner.',
      'The device still belongs to them. Getting it out would take surgery your insurance will not cover.',
      'You wanted a free focus boost. You got a recurring bill attached to your brain.',
    ],
    choices: [{ id: 'real', label: 'See what\'s real', to: 'reveal', style: 'cta', recap: 'Reached the ending: Locked In' }],
    media: ['Subscription statement graphic (planned)', 'Recap panel'],
  },

  // 11 --------------------------------------------------------------
  ending_dark: {
    id: 'ending_dark',
    step: 'Ending: Left in the Dark',
    level: 5,
    panel: 'ending',
    endingName: 'Left in the Dark',
    title: () => 'Ending 2 of 4: Left in the Dark',
    story: (f) => [
      'Nothing happens at first. The app stops updating. Then, one March morning, Memory Boost stops responding.',
      'The support email bounces. The old website redirects to an acquisition notice.',
      f.updated === false
        ? 'Safe Mode was already limiting you, so you barely notice the difference. That is the strangest part.'
        : 'The implant is still in your head, working a little less every month.',
      'Nobody is coming to fix it. Nobody owns the problem anymore.',
    ],
    choices: [{ id: 'real', label: 'See what\'s real', to: 'reveal', style: 'cta', recap: 'Reached the ending: Left in the Dark' }],
    media: ['Fading signal graphic (planned)', 'Recap panel'],
  },

  // 12 --------------------------------------------------------------
  ending_rights: {
    id: 'ending_rights',
    step: 'Ending: Know Your Rights',
    level: 2,
    panel: 'ending',
    endingName: 'Know Your Rights',
    title: () => 'Ending 3 of 4: Know Your Rights',
    story: (f) => [
      'You scrolled to the very end of the terms, so you knew Section 16 existed. You write to the Privacy Office and file a complaint with your state attorney general\'s consumer protection office.',
      f.privacyPlus
        ? 'Your data stayed with fewer partners because you paid for Privacy+. Not everyone can.'
        : 'Some of your data had already gone to partners, and you cannot unshare it.',
      'The company has to answer you, and it does. The implant still cannot be repaired.',
      'You write to your state representative too. Her office says you are the first person to ask about neural data.',
      'Reading helped. But it should not take a teenager reading 47 pages at midnight to get basic protections.',
    ],
    choices: [{ id: 'real', label: 'See what\'s real', to: 'reveal', style: 'cta', recap: 'Reached the ending: Know Your Rights' }],
    media: ['Complaint letter graphic (planned)', 'Recap panel'],
  },

  // 13 --------------------------------------------------------------
  ending_optout: {
    id: 'ending_optout',
    step: 'Ending: The Opt-Out',
    level: 0,
    panel: 'timeline',
    endingName: 'The Opt-Out',
    title: () => 'Ending 4 of 4: The Opt-Out',
    story: () => [
      'You tapped "No thanks." Nothing happened. You still have your own brain, your own sleep problems, and a slightly different social life.',
      'Over the next year you watch Maya get the notices below, one by one.',
      'Those notices are the shape of a real shutdown. Second Sight sold its Argus II retinal implant to about 350 blind people, then stopped making and supporting the technology. One patient learned secondhand in 2020 that the company had abandoned it. (IEEE Spectrum, 2022.)',
      'Your choice was real because it came before the implant. After the surgery, every "decline" came with a price.',
    ],
    choices: [{ id: 'real', label: 'See what\'s real', to: 'reveal', style: 'cta', recap: 'Reached the ending: The Opt-Out' }],
    media: ['Timeline of Maya\'s four notices (preview of the unplayed story)', 'Recap panel'],
  },

  // 14 --------------------------------------------------------------
  reveal: {
    id: 'reveal',
    step: 'The reveal',
    level: 0,
    theme: 'reveal',
    panel: 'reveal',
    title: () => 'This has already happened.',
    story: () => [
      'CortexOS is not real. But a version of this story has already happened to real patients.',
    ],
    choices: [{ id: 'again', label: 'Play again', to: 'intro', style: 'cta', restart: true, recap: 'Played again' }],
    media: [
      'Full-page reveal with a sticky section nav',
      'Parallax illustrations for the four real cases (still when calm mode or reduced motion is on)',
      'Choice path, expandable dark-pattern cards, ethical orientation, and sources',
    ],
  },
};

export const SCREEN_ORDER: ScreenId[] = [
  'intro',
  'offer',
  'permissions',
  'honeymoon',
  'update',
  'paywall',
  'ads',
  'data',
  'sunset',
  'ending_locked',
  'ending_dark',
  'ending_rights',
  'ending_optout',
  'reveal',
];

export const ENDINGS: ScreenId[] = ['ending_locked', 'ending_dark', 'ending_rights', 'ending_optout'];
