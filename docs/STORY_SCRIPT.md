# Terms & Conditions: Story Script and Outline (1st Draft)

*Multimodal Project, interactive story website. Fictional product: CortexOS.*

## What this draft contains

- A **working, playable prototype** (React, TypeScript, CSS) with all 14 screens, four endings, and the blue-to-red design shift.
- The **full script** below, generated from the same data the site uses.
- A **media outline** for each screen (what image, interaction, or effect appears there).
- The **real-world reveal** with sources, and my ethical orientation toward the issue.

## Audience and goal

Teens and young adults who routinely tap "Agree" without reading. The goal is to let them *feel* how a series of small, reasonable-seeming consents can end somewhere exploitative, then show that a version of this has already happened to real patients. Tone: friendly and polished at first, then pushy and erratic. Design: clean blue screens that degrade into red, cluttered ones.

## Branch map

```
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
```

Screens 10 to 13 are the four endings; screen 14 is the shared reveal.

## Script by screen

### Screen 1: Title
*Design level 0 of 5.*

**On screen title:** Terms & Conditions

**Narration**

> You are a junior in high school. In the next few minutes you will make a series of small choices about a brain implant called CortexOS.

> None of them will feel like a big deal.

**App voice**

- CortexOS is fictional. The ending is not.

**Choices**

- **Begin** → The offer

**Media and interaction outline**

- Title card with CortexOS logo (SVG)
- Name field (stays in the browser)
- Calm-mode toggle

### Screen 2: The offer
*Design level 0 of 5.*

**On screen title:** Think clearer. Sleep deeper. Free for students.

**Narration**

> Jordan, your school just announced a pilot program with CortexOS, a brain implant that helps with focus and sleep.

> It is free. Half your grade has already signed up. The consent form is 47 pages, but the nurse says everyone just taps Agree.

**Choices**

- **Accept & Get My Implant** *(It only takes 2 minutes!)* → First launch
- **No thanks** → Ending: The Opt-Out

**Dark pattern shown to the player:** Social proof and "free". "Half your grade" makes saying no feel strange, and "free" hides the real price: your data.

**Media and interaction outline**

- Hero illustration: head with chip and signal arcs (SVG)
- 3 fictional student testimonials
- Scrollable Terms v1.0 excerpt (8 clauses)

### Screen 3: First launch
*Design level 1 of 5.*

**On screen title:** Welcome to CortexOS, Jordan!

**Narration**

> Surgery was quick. You wake up with a small ache and a very cheerful notification.

> Maya, your lab partner, got hers last week. "Everyone just taps Allow All," she says.

**App voice**

- Let's personalize your experience. CortexOS works best when it really knows you.

**Choices**

- **Allow All (Recommended)** → Week 3
- **Essential only** *(Some features may be limited)* → Week 3

**Dark pattern shown to the player:** Pre-selected "Recommended" option. The data-hungry choice is big, blue, and recommended. The protective choice is small, grey, and warns you that things will get worse.

**Media and interaction outline**

- Permissions list with 5 data types
- Two buttons with unequal visual weight

### Screen 4: Week 3
*Design level 1 of 5.*

**On screen title:** Week 3: It's working.

**Narration**

> It really is. You fall asleep faster. Your grades tick up. Your parents are thrilled.

> You stop thinking about the implant at all, which is the whole idea.

> *(variant)* Even with Essential only, the focus tracking works fine. You start to wonder what you were worried about.

**App voice**

- Update 2.0 is ready: Memory Boost. Install tonight while you sleep.

**Choices**

- **Install tonight** → Update 2.0 terms
- **Remind me later** → Update 2.0 terms

**Dark pattern shown to the player:** Reward first, ask later. After weeks of real benefits, saying no feels like giving something up.

**Media and interaction outline**

- Stat tiles: focus, sleep, streak
- Update notification card

### Screen 5: Update 2.0 terms
*Design level 2 of 5.*

**On screen title:** Update 2.0: before we install...

**Narration**

> Your phone buzzes at 11:48 p.m. The CortexOS app wants you to accept updated terms.

> It will only take a second, the app promises.

> *(variant)* You put it off last time. This time the app is less patient.

**App voice**

- To keep your implant fully functional, please accept our updated Terms of Service (v2.0).
- (variant) Without this update, your device will switch to Safe Mode in 3 hours.

**Choices**

- **Agree & Install** → Trial ends
- **Decline** *(Your device will run in Safe Mode)* → Trial ends

**Dark pattern shown to the player:** Take-it-or-leave-it consent. A wall of legalese, a deadline, and a penalty for declining. That is not a free choice.

**Media and interaction outline**

- Scrollable Terms v2.0 excerpt (8 clauses)
- Safe Mode warning banner (appears if the player postponed)

### Screen 6: Trial ends
*Design level 3 of 5.*

**On screen title:** Your free trial has ended.

**Narration**

> Memory Boost was free for 30 days. It turns out "Pilot Period" had an end date.

> The school form asked for a card "for emergencies." It is still on file.

> *(variant)* Because you declined 2.0, your device is in Safe Mode. Everything feels a little foggy, and a banner says Pro would fix that.

**App voice**

- We noticed your focus dropped 12% this week. Don't fall behind.

**Choices**

- **Subscribe: $14.99/mo** → Who gets your data
- **No thanks, I'd rather stay distracted** → Ads everywhere

**Dark pattern shown to the player:** Confirmshaming and fake urgency. The decline button insults you, and the countdown makes a normal business decision feel like an emergency.

**Media and interaction outline**

- Plan cards: Basic vs Focus Pro
- Countdown timer (static in calm mode)

### Screen 7: Ads everywhere
*Design level 4 of 5.*

**On screen title:** Your thoughts are now ad-supported.

**Narration**

> Basic is free, technically. Every 20 minutes, something shows up between you and whatever you were thinking.

> One of the pop-ups looks serious. It is not.

**App voice**

- Threats detected! CortexGuard can fix this in one tap.

**Choices**

- **FIX NOW: Install CortexGuard (free)** *(Requires access to your messages and location)* → Who gets your data
- **Close everything and continue** → Who gets your data *(locked unless: Close all the pop-ups first.)*

**Dark pattern shown to the player:** Scareware and whack-a-mole pop-ups. A fake virus alert rushes you into a worse deal, and closing one pop-up spawns more.

**Media and interaction outline**

- Interactive pop-up field (dismissible; spawns more)
- Fake virus alert
- Ticker banner

### Screen 8: Who gets your data
*Design level 4 of 5.*

**On screen title:** Good news! You're helping our partners.

**Narration**

> A tutoring company texts you about "low Sunday focus." Your homeroom teacher mentions your "attention score." You never told anyone about your Sundays.

> Because you allowed all data and accepted the v2.0 terms, 14 partners are getting a piece of you.

> Pro removed the ads. Privacy is a separate add-on.

> *(variant)* Declining 2.0 limited the sharing, but it did not stop the collecting. 2 partners still got something.

> *(variant)* Privacy is a separate add-on.

**App voice**

- Your data helps our partners build better experiences for students like you.

**Choices**

- **Get Privacy+ for $9.99/mo** *(Stops new sharing with partners)* → The shutdown
- **Keep sharing** → The shutdown

**Dark pattern shown to the player:** Privacy as a premium feature. Sharing is the default and protection costs extra, so the people with the least money get the least privacy.

**Media and interaction outline**

- Partner list (2 to 14 rows depending on choices)
- Text-message mockups (planned for final)

### Screen 9: The shutdown
*Design level 5 of 5.*

**On screen title:** An exciting update about the future of CortexOS

**Narration**

> Four months later, an email arrives at 6:02 a.m.

> CortexOS, Inc. has been "acquired." Support ends in 30 days. Your implant is not going anywhere.

**Choices**

- **Join Legacy Care: $39/mo** → Ending: Locked In
- **Do nothing** → Ending: Left in the Dark
- **Request my data and file a complaint** *(Section 16: Your Rights)* → Ending: Know Your Rights *(locked unless: Locked: you never saw Section 16, so you do not know this is possible.)*

**Dark pattern shown to the player:** Cheerful tone for bad news. The email celebrates while ending support. The company's obligations stopped exactly where Section 14.2 said they would.

**Media and interaction outline**

- Email mockup with cheerful copy
- Three choices; the third unlocks only if the player read to Section 16

### Screen 10: Ending: Locked In
*Design level 5 of 5.*

**On screen title:** Ending 1 of 4: Locked In

**Narration**

> You pay. $39 a month, then $49 when "Legacy Care" becomes "Legacy Care Plus." Miss a payment and the implant drops to Safe Mode.

> Your data keeps flowing to Nexus, the new owner.

> The device still belongs to them. Getting it out would take surgery your insurance will not cover.

> You wanted a free focus boost. You got a recurring bill attached to your brain.

> *(variant)* You are paying for Privacy+ too. Your protection and your device are both subscriptions now.

**Choices**

- **See what's real** → The reveal

**Media and interaction outline**

- Subscription statement graphic (planned)
- Recap panel

### Screen 11: Ending: Left in the Dark
*Design level 5 of 5.*

**On screen title:** Ending 2 of 4: Left in the Dark

**Narration**

> Nothing happens at first. The app stops updating. Then, one March morning, Memory Boost stops responding.

> The support email bounces. The old website redirects to an acquisition notice.

> The implant is still in your head, working a little less every month.

> Nobody is coming to fix it. Nobody owns the problem anymore.

> *(variant)* Safe Mode was already limiting you, so you barely notice the difference. That is the strangest part.

**Choices**

- **See what's real** → The reveal

**Media and interaction outline**

- Fading signal graphic (planned)
- Recap panel

### Screen 12: Ending: Know Your Rights
*Design level 2 of 5.*

**On screen title:** Ending 3 of 4: Know Your Rights

**Narration**

> You scrolled to the very end of the terms, so you knew Section 16 existed. You write to the Privacy Office and file a complaint with your state attorney general's consumer protection office.

> Some of your data had already gone to partners, and you cannot unshare it.

> The company has to answer you, and it does. The implant still cannot be repaired.

> You write to your state representative too. Her office says you are the first person to ask about neural data.

> Reading helped. But it should not take a teenager reading 47 pages at midnight to get basic protections.

> *(variant)* Your data stayed with fewer partners because you paid for Privacy+. Not everyone can.

**Choices**

- **See what's real** → The reveal

**Media and interaction outline**

- Complaint letter graphic (planned)
- Recap panel

### Screen 13: Ending: The Opt-Out
*Design level 0 of 5.*

**On screen title:** Ending 4 of 4: The Opt-Out

**Narration**

> You tapped "No thanks." Nothing happened. You still have your own brain, your own sleep problems, and a slightly different social life.

> Over the next year you watch Maya get the notices below, one by one.

> Your choice was real because it came before the implant. After the surgery, every "decline" came with a price.

**Choices**

- **See what's real** → The reveal

**Media and interaction outline**

- Timeline of Maya's four notices (preview of the unplayed story)
- Recap panel

### Screen 14: The reveal
*Design level 0 of 5 (sober reveal theme).*

**On screen title:** This has already happened.

**Narration**

> CortexOS is not real. But a version of this story has already happened to real patients.

**Choices**

- **Play again** → Title

**Media and interaction outline**

- Choice recap
- Dark-pattern list (only for screens you saw)
- 4 real-world case cards
- Ethical orientation
- Sources

## Ethical orientation (shown on the reveal screen)

1. **Consent has to be real.** It should be informed, specific, and revocable, and it should never be pried out of you by threatening to switch off something your body now depends on.
2. **A device in your body creates duties that outlast a business plan.** Companies should be held to standards for how long they support the device, including repairs, security updates, and a safe way out if they shut down.
3. **Brain data is not ordinary data.** It deserves the strictest limits on what gets collected, who it is shared with, and how long it is kept.
4. **Do not blame the user.** The question is not "Why didn't you read the terms?" It is "Why were the terms allowed to say that?"

## Real cases used in the reveal

- **Second Sight Argus II.** Second Sight sold its Argus II retinal implant to about 350 blind people, then stopped making and supporting the technology. One patient learned secondhand in 2020 that the company had abandoned it. When another patient's system broke, he had to crowdsource spare parts. *(IEEE Spectrum, 2022)*
- **The NameDrop study.** In 2016, researchers had 543 students join a fake social network called NameDrop. About 74% skipped the privacy policy by choosing "quick join," and 98% missed clauses that gave data to the NSA and employers and promised their first-born child. *(Obar & Oeldorf-Hirsch, 2016)*
- **Consumer neurotech today.** In 2024 the Neurorights Foundation reviewed 30 consumer neurotechnology companies. Nearly all appeared to have access to users' neural data with no meaningful limits on that access. *(Bloomberg Law, 2024)*
- **The law is just starting.** Colorado became the first state to protect neural data (HB 24-1058, signed April 17, 2024). California followed with SB 1223, effective January 1, 2025, and Montana and Connecticut have since passed their own laws. *(Colorado General Assembly; Future of Privacy Forum; Cooley / Law360)*

## Sources

- Their Bionic Eyes Are Now Obsolete and Unsupported. Eliza Strickland and Mark Harris, IEEE Spectrum, Feb. 2022. https://spectrum.ieee.org/bionic-eye-obsolete
- Bionic right to repair (follow-up). IEEE Spectrum. https://spectrum.ieee.org/bionic-right-to-repair
- Do You Read Terms Of Service Contracts? Not Many Do. NPR Morning Edition, Aug. 2016 (on Obar and Oeldorf-Hirsch). https://www.npr.org/2016/08/23/491024846/do-you-read-terms-of-service-contracts-not-many-do-research-shows
- Users sign away their firstborns on fake social network. Naked Security (Sophos), July 2016. https://news.sophos.com/en-us/2016/07/15/users-sign-away-their-firstborns-on-fake-social-network/
- Colorado HB 24-1058, Protect Privacy of Biological Data. Colorado General Assembly. https://leg.colorado.gov/bills/HB24-1058
- Colorado Protects Brain Wave Privacy With First Neurodata Law. Bloomberg Law, April 2024. https://news.bloomberglaw.com/privacy-and-data-security/colorado-protects-brain-wave-privacy-with-first-neurodata-law
- State Neural Data Laws tracker. Future of Privacy Forum, Summer 2025. https://fpf.org/wp-content/uploads/2025/08/Neural-Data-State-Tracker-Chart.pdf
- Comparing New Neural Data Privacy Laws In 4 States. Cooley, via Law360, 2025. https://cdp.cooley.com/wp-content/uploads/2025/06/Law360-Comparing-New-Neural-Data-Privacy-Laws-In-4-States.pdf

## Accessibility measures already in the draft

- Readable system fonts at 17 to 18 px, and every theme color pair is checked against WCAG AA contrast (`scripts/check-contrast.ts`).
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
