# Saige product spec v1: the from-scratch K–5 math tutor

**Owner:** Roger (co-founder) for Jamie · **Date:** December 14, 2026 (ET) · **Status:** draft for Jamie's review · **Target:** the December 16, 2026 rebuild (P0)

This file is the spec Jamie asked to commit. The benchmark rows below are the 184 Florida B.E.S.T. codes from section 2, stored as data in `src/saige/benchmarks.ts` and seeded into `SaigeBenchmark`. Prerequisite links are instructional judgment, not an official Florida sequence.

## 0. Fixed decisions and scope

- No AI chat for children. The child never types to or talks with an AI.
- Brand is style tile v5: paper `#fefdfc`, card `#fff`, hairline `#d9dee6`, slate ink `#1c222b`, muted `#525e6f`, Royal Blue `#1c59e4`, leaf `#1d8042` for mastered or correct, amber `#f4a437` and sunshine `#ffd22e` as fills only, retry `#fff2d8` with `#8a4b08` text ("Not yet. Here's a hint."), Calm Mode mist `#eef6f5` and sage teal `#2a8f7a`. Bricolage Grotesque headings, DM Sans body, tabular numbers. No red in child views.
- The step mark is the faceless companion: Ready, Mastery Nod, Calm. No faces or mascots.
- Interest themes: Sports `#3b5b8c`, Space `#4338ca`, Gaming `#0e7490`, Movies `#a21caf`, about 10% of the screen.
- Parent features that stay: trust banner, 10/15/20 minute sessions, Calm Mode, Weekly Mastery Note, printable Florida portfolio.
- Wording: "Saige", "home-education", prices labeled "proposed".
- P0 is the full experience for grades 2–5. Grades 3–4 are deepest, grade 5 is complete, grade 2 is complete as catch-up.
- K–1 practice is P1/P2. P0 includes a 6–10 item read-aloud K–1 gap probe inside the diagnostic.
- P0 motivation is exactly two mechanics: a mastery map with deterministic collectibles, and a practice-day streak with automatic freezes (max 2). No leaderboards, countdown timers, loot, or currency.
- Children never see a paywall, upsell, or ad. The Kids' Promise: "No ads. No AI chat for children. We don't sell children's data. No upsells or purchase prompts shown to children."

## 1. Principles

Mastery before progress. The diagnostic walks back along prerequisites. A miss is amber information, not a falling score. Sessions are 10, 15, or 20 minutes and end with "Today's N minutes are done." Themes change the story, not the math. Every skill carries a Florida B.E.S.T. code. Saige organizes the math record. It does not guarantee an evaluation outcome under Fla. Stat. § 1002.41.

## 2. Skill map

184 benchmarks. K 22, grade 1 26, grade 2 27, grade 3 34, grade 4 39, grade 5 36. Strands: NSO, FR, AR, M, GR, DP. Worlds: Number Peaks, Fraction Falls, Pattern Path, Measure Meadow, Shape Studio, Data Dock.

The K–1 probe uses MA.K.NSO.1.1, MA.K.NSO.2.2, MA.K.NSO.3.2, MA.K.AR.1.1, MA.1.NSO.1.3, MA.1.NSO.2.1, and MA.1.NSO.2.2.

Coverage by grade is in [SAIGE_COVERAGE.md](SAIGE_COVERAGE.md).

## 3. Learning loop

Placement stops at 15 items or 14 minutes, whichever comes first, with no visible timer. It stays under 15 minutes. It starts in the enrolled grade, samples every strand, walks to a prerequisite after two misses, and can move one grade ahead after two clean corrects. Below grade 2 it runs the K–1 probe and tells the parent if a gap is found.

A daily session is about 20% review, 60% the target skill, 20% a short check. The target is the earliest unmastered grade 2–5 skill whose P0 prerequisites are mastered. Support, standard, and apply levels move with recent results.

Mastery requires all of: at least 8 of the last 10 scored attempts correct on standard or apply, at least 6 of those correct with no hint beyond a nudge, at least one themed or apply item, evidence from at least 2 sessions, and a correct review at least 2 days later. Until the review, the state is Almost there. States: Not started, Learning, Practicing, Almost there, Mastered, Review due. No falling score is shown.

Reviews are scheduled at 3, 7, 16, 35, and 60 days. A miss returns the skill to the 3-day interval and marks Review due. It is not marked lost.

Hints are a ladder: nudge, model, worked step, worked example. Calm Mode is the mist surface, one step at a time, copy "Let's take a breath and look at it together."

## 4. Motivation

Collectibles are one per mastered skill, deterministic, re-skinned by theme. The streak counts planned practice days. Freezes are automatic, up to 2. A broken streak says "Welcome back. Let's keep going." The streak is not shown during a problem.

When time or the planned items are done, the screen says "Today's N minutes are done." There is no keep-going button.

## 5. Screens

Public: landing, proposed pricing, Kids' Promise. Parent: household, placement, today's session, weekly note, portfolio print, settings for length and theme. Child: practice with a theme header, Listen, hint, amber retry, Calm Mode, session end. Demo: `/demo` for Leo, grade 4, labeled example data, no account.

## 6. Reporting

The weekly note lists sessions, problems, time, skill states, and a plain-language insight. The portfolio is a practice record for home education, prints in black and white, and does not claim an evaluation outcome.

### 6.1 On track for grade level

The default parent view, on the household dashboard and in the demo, is "On track for grade level." It shows skills mastered versus the number expected by this point in the year. The expected number is labeled “Based on how far we are into the school year.” It is the share of August 10 through May 28 that has passed, applied to that grade's Florida B.E.S.T. benchmarks. It is not a published test figure. A pace label uses leaf, Royal Blue, or amber, never red. The view also shows growth since the starting point and the next three skills. If no starting point is stored, it says the placement check sets it. It does not invent one.

National, Florida, and district figures sit behind a collapsed "See public benchmarks" control. They are context sentences, not bars beside the child. The panel is closed by default and is not on the demo's first view. Children do not see it. Each sentence keeps its source and year. NCES states that NAEP Proficient does not signify meeting grade-level expectations. Home-education students do not take these tests. The view is not a test score, a percentile, or a rank.

Miami-Dade figures in this build come from a secondary summary of the FLDOE release (the Palm Beach County FY26 table) because the official grade-level district workbook could not be downloaded. Broward uses Broward's own appendix. Palm Beach uses Palm Beach's own summary. Other districts say data not available.

## 7. Engineering

Next.js, Prisma, Postgres. Privacy-friendly events, with no child name, email, or id: `hero_click` (which call to action), `demo_start`, `demo_complete`, `placement_start`, `placement_complete`, `account_created`, `trial_start`, `benchmarks_opened`. They call Vercel Analytics when that script is present. `NEXT_PUBLIC_HERO_VARIANT` or `?hero=` selects `current`, `placement`, or `trial`. The default is `placement`. Reviewed migration `20261214140000_saige_p0` only adds columns and tables. Legacy tables stay so the current production deployment is not rewritten. `vercel-build` no longer runs `prisma db push`. Preview deploys of this branch apply that migration. Production is not merged and is not retargeted.

## 8. Not in this build

Full drag canvases for every item type in section 2.8 (protractor, 3D cube fill, coordinate plotting, graph builder). K–1 practice. Payments. Email of the weekly note. Percentile comparisons. A Florida teacher review of the prerequisite links.
