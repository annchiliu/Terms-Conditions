// Reusable story content: fictional terms excerpts, partners, testimonials, and the real-world facts.
// Everything about CortexOS is invented. Everything in REAL_CASES and SOURCES is real and cited.

export interface Clause {
  num: string;
  title: string;
  text: string;
}

/** Excerpt shown on the offer screen. The last clause (Your Rights) is only seen by reading to the end. */
export const TERMS_V1: Clause[] = [
  { num: '1.2', title: 'Eligibility', text: 'You confirm that you are 13 or older and that a parent or guardian has consented on your behalf.' },
  { num: '2.1', title: 'License', text: 'CortexOS software and the CortexOS Device are licensed to you, not sold. The Device remains the property of CortexOS, Inc.' },
  { num: '3.4', title: 'Data We Collect', text: 'To provide the Service we collect neural activity patterns, attention and sleep signals, and usage data.' },
  { num: '4.2', title: 'How We Use Data', text: 'We use collected data to improve and personalize the Service and for other business purposes.' },
  { num: '6.1', title: 'Fees', text: 'The CortexOS Basic plan is free during the Pilot Period. Fees may apply afterward.' },
  { num: '12.1', title: 'Changes', text: 'We may update these Terms at any time. Continued use of the Service means you accept the updated Terms.' },
  { num: '14.2', title: 'Support', text: 'We may modify, suspend, or discontinue the Service or any feature at any time without notice or liability.' },
  { num: '16', title: 'Your Rights', text: 'You may request a copy of your data, or its deletion, by writing to the Privacy Office, CortexOS, Inc. Requests may take up to 90 days.' },
];

/** Excerpt shown on the update screen. Worse than v1 in every way that matters. */
export const TERMS_V2: Clause[] = [
  { num: '2.1', title: 'Revised License', text: 'Your license to use the Device is revocable and non-transferable. The Device remains the property of CortexOS, Inc.' },
  { num: '3.4', title: 'Data We Collect', text: 'In addition to neural activity patterns, we collect mood and memory-recall signals, location, and app and message metadata ("Context Data").' },
  { num: '4.1', title: 'Data Sharing', text: 'We may share de-identified and aggregated neural, behavioral, and Context Data with trusted partners, including advertisers, insurers, schools, and researchers.' },
  { num: '6.2', title: 'Subscription', text: 'Features introduced after the Pilot Period are paid features. Prices may change at any time.' },
  { num: '9.3', title: 'Arbitration', text: 'You waive the right to bring or join a class action.' },
  { num: '12.1', title: 'Changes', text: 'We may update these Terms at any time. Continued use of the Service means you accept the updated Terms.' },
  { num: '14.2', title: 'Discontinuation', text: 'We may discontinue the Service or any Device feature at any time. We are not obligated to provide repair, replacement, security updates, or removal of the Device.' },
  { num: '16', title: 'Your Rights', text: 'You may request a copy of your data, or its deletion, in writing. We may retain data we consider necessary for business purposes.' },
];

export interface Testimonial {
  name: string;
  age: number;
  quote: string;
  color: string;
}

// Fictional people, labelled as such in the credits.
export const TESTIMONIALS: Testimonial[] = [
  { name: 'Priya', age: 16, quote: 'I fall asleep in minutes now. My chem grade went up a full letter.', color: '#1e4fd8' },
  { name: 'Marcus', age: 17, quote: 'Free? Easiest yes of my life. Wish I had it for midterms.', color: '#0f766e' },
  { name: 'Ellie', age: 15, quote: 'My whole friend group got it. The app just tells you what to tap.', color: '#7c3aed' },
];

export interface Partner {
  name: string;
  got: string;
}

// The first N are shown depending on what the player agreed to.
export const PARTNERS: Partner[] = [
  { name: 'BrightPath Tutoring', got: 'focus patterns, Sunday routines' },
  { name: 'Hallway Analytics (school dashboard)', got: 'attention score' },
  { name: 'Lumen Family Insurance', got: 'sleep and mood trends' },
  { name: 'Pulse Games', got: 'reward-response patterns' },
  { name: 'NovaCollege Prep', got: 'memory-recall scores' },
  { name: 'SnackLoop Rewards', got: 'daily routine and location' },
  { name: 'Orbit Ads Network', got: 'mood signals' },
  { name: 'Calma Wellness App', got: 'stress markers' },
  { name: 'StudyStack', got: 'study-hour patterns' },
  { name: 'Verity Research Group', got: 'de-identified neural activity' },
  { name: 'AutoQuote Insurance', got: 'sleep cycles' },
  { name: 'Crestline Staffing', got: 'attention trends' },
  { name: 'Peak Energy Drinks', got: 'fatigue windows' },
  { name: 'Nimbus Data Co.', got: 'bundled behavioral profile' },
];

export function partnerCount(data: 'full' | 'limited' | null, updated: boolean | null): number {
  if (data === 'full') return updated ? 14 : 6;
  return updated ? 5 : 2;
}

export const POPUPS = [
  { id: 'virus', kind: 'virus', title: 'WARNING: Your CortexOS is at risk', body: '3 neural threats detected. Your thoughts may be exposed.' },
  { id: 'ad1', kind: 'ad', title: 'Brain feeling slow?', body: 'Try FocusJuice. 40% off for the next 20 minutes.' },
  { id: 'ad2', kind: 'ad', title: 'Upgrade to Pro', body: 'Remove ads and unlock Memory Boost.' },
  { id: 'ad3', kind: 'ad', title: 'Tutors near you', body: 'Your focus score qualifies you for a free trial session.' },
] as const;

export const TOASTS_BY_LEVEL: Record<number, string[]> = {
  2: ['Reminder: Update 2.0 is waiting for you.', 'Tip: Sleep tracking works best with all permissions on.'],
  3: ['Your focus is down 12% this week. Upgrade to fix it.', '3 friends are using Focus Pro. Join them.'],
  4: ['Unusual activity detected. Tap to review.', 'You have been selected. Claim your reward.', 'How are your thoughts today? Rate us.'],
  5: ['Your account needs attention.', 'Legacy Mode begins soon.', 'We miss the old you.'],
};

export interface RealCase {
  id: string;
  label: string;
  headline: string;
  body: string;
  source: string;
}

export const REAL_CASES: RealCase[] = [
  {
    id: 'argus',
    label: 'Second Sight Argus II',
    headline: 'The implant outlived the company.',
    body:
      'Second Sight sold its Argus II retinal implant to about 350 blind people, then stopped making and supporting the technology. One patient learned secondhand in 2020 that the company had abandoned it. When another patient\'s system broke, he had to crowdsource spare parts.',
    source: 'IEEE Spectrum, 2022',
  },
  {
    id: 'namedrop',
    label: 'The NameDrop study',
    headline: 'Almost no one reads the terms.',
    body:
      'In 2016, researchers had 543 students join a fake social network called NameDrop. About 74% skipped the privacy policy by choosing "quick join," and 98% missed clauses that gave data to the NSA and employers and promised their first-born child.',
    source: 'Obar & Oeldorf-Hirsch, 2016',
  },
  {
    id: 'neurotech',
    label: 'Consumer neurotech today',
    headline: 'Brain data is already being collected.',
    body:
      'In 2024 the Neurorights Foundation reviewed 30 consumer neurotechnology companies. Nearly all appeared to have access to users\' neural data with no meaningful limits on that access.',
    source: 'Bloomberg Law, 2024',
  },
  {
    id: 'laws',
    label: 'The law is just starting',
    headline: 'A handful of states have acted.',
    body:
      'Colorado became the first state to protect neural data (HB 24-1058, signed April 17, 2024). California followed with SB 1223, effective January 1, 2025, and Montana and Connecticut have since passed their own laws.',
    source: 'Colorado General Assembly; Future of Privacy Forum; Cooley / Law360',
  },
];

export const ORIENTATION: { title: string; text: string }[] = [
  {
    title: 'Consent has to be real.',
    text: 'It should be informed, specific, and revocable, and it should never be pried out of you by threatening to switch off something your body now depends on.',
  },
  {
    title: 'A device in your body creates duties that outlast a business plan.',
    text: 'Companies should be held to standards for how long they support the device, including repairs, security updates, and a safe way out if they shut down.',
  },
  {
    title: 'Brain data is not ordinary data.',
    text: 'It deserves the strictest limits on what gets collected, who it is shared with, and how long it is kept.',
  },
  {
    title: 'Do not blame the user.',
    text: 'The question is not "Why didn\'t you read the terms?" It is "Why were the terms allowed to say that?"',
  },
];

export interface SourceLink {
  title: string;
  detail: string;
  url: string;
}

export const SOURCES: SourceLink[] = [
  { title: 'Their Bionic Eyes Are Now Obsolete and Unsupported', detail: 'Eliza Strickland and Mark Harris, IEEE Spectrum, Feb. 2022', url: 'https://spectrum.ieee.org/bionic-eye-obsolete' },
  { title: 'Bionic right to repair (follow-up)', detail: 'IEEE Spectrum', url: 'https://spectrum.ieee.org/bionic-right-to-repair' },
  { title: 'Do You Read Terms Of Service Contracts? Not Many Do', detail: 'NPR Morning Edition, Aug. 2016 (on Obar and Oeldorf-Hirsch)', url: 'https://www.npr.org/2016/08/23/491024846/do-you-read-terms-of-service-contracts-not-many-do-research-shows' },
  { title: 'Users sign away their firstborns on fake social network', detail: 'Naked Security (Sophos), July 2016', url: 'https://news.sophos.com/en-us/2016/07/15/users-sign-away-their-firstborns-on-fake-social-network/' },
  { title: 'Colorado HB 24-1058, Protect Privacy of Biological Data', detail: 'Colorado General Assembly', url: 'https://leg.colorado.gov/bills/HB24-1058' },
  { title: 'Colorado Protects Brain Wave Privacy With First Neurodata Law', detail: 'Bloomberg Law, April 2024', url: 'https://news.bloomberglaw.com/privacy-and-data-security/colorado-protects-brain-wave-privacy-with-first-neurodata-law' },
  { title: 'State Neural Data Laws tracker', detail: 'Future of Privacy Forum, Summer 2025', url: 'https://fpf.org/wp-content/uploads/2025/08/Neural-Data-State-Tracker-Chart.pdf' },
  { title: 'Comparing New Neural Data Privacy Laws In 4 States', detail: 'Cooley, via Law360, 2025', url: 'https://cdp.cooley.com/wp-content/uploads/2025/06/Law360-Comparing-New-Neural-Data-Privacy-Laws-In-4-States.pdf' },
];
