import Link from "next/link";
import { HeroActions } from "@/components/saige/HeroActions";
import { HeroPreview } from "@/components/saige/HeroPreview";
import { DemoShowcase } from "@/components/saige/DemoShowcase";
import { PublicHeader } from "@/components/PublicHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { TrustBanner } from "@/components/TrustBanner";
import { THEMES, type InterestId } from "@/lib/interest";
import { heroVariant } from "@/saige/hero";

const steps = [
  {
    n: "01",
    title: "You set the time",
    text: "Choose 10, 15, or 20 minutes. Add a child with a nickname and a grade. No child email.",
  },
  {
    n: "02",
    title: "A short placement",
    text: "A free placement check on the Florida B.E.S.T. map for grades 2–5. It finds the starting point.",
  },
  {
    n: "03",
    title: "A two-minute note",
    text: "Each week: sessions, problems, time, and which skills are Mastered, Building, or Up next.",
  },
] as const;

const prices = [
  {
    name: "Placement check",
    price: "Free",
    detail: "The diagnostic, before any paid plan.",
  },
  {
    name: "Plus",
    price: "$24/mo or $199/yr",
    detail: "Proposed family price for ongoing practice.",
  },
  {
    name: "Mastery (ESA)",
    price: "$399",
    detail: "Proposed. A portfolio record a Florida ESA family might use. Not an ESA approval.",
  },
  {
    name: "Microschool",
    price: "$120/seat",
    detail: "Proposed seat price for a small school.",
  },
] as const;

export default function HomePage() {
  const variant = heroVariant({ env: process.env.NEXT_PUBLIC_HERO_VARIANT });
  return (
    <>
      <PublicHeader />
      <main>
        <section className="hero saige-hero">
          <div className="hero-grid">
            <div className="hero-copy-col">
              <p className="eyebrow hero-eyebrow">K–5 math · Florida home-education</p>
              <h1>
                Small steps.
                <br />
                <span>Real understanding.</span>
              </h1>
              <p className="hero-copy">
                Saige is a math tutor for Florida home-education families. It finds the gap, practices
                in calm 10–20 minute sessions, and keeps a record. Florida B.E.S.T. math for grades 2–5, with a quick K–1 gap check built in.
              </p>
              <HeroActions envVariant={variant} />
            </div>
            <HeroPreview />
          </div>
        </section>

        <section className="demo-band" id="demo">
          <div className="shell">
            <div className="section-heading">
              <h2>Try the demo</h2>
              <p className="section-lede">Leo, grade 4, is an example. No account, and nothing is saved.</p>
            </div>
            <DemoShowcase embedded />
          </div>
        </section>

        <section className="shell" id="samples">
          <div className="section-heading">
            <h2>What you&apos;ll get</h2>
            <p className="section-lede">Samples only. Each one is labeled example data.</p>
          </div>
          <div className="step-grid three">
            <article className="card" style={{ padding: 18 }}>
              <p className="example-pill">Example data</p>
              <h3>Starting Point report</h3>
              <p>Leo, grade 4. Secure so far: adding like fractions. Gap to close: multi-digit multiplication. First three skills: MA.4.FR.2.2, MA.4.NSO.2.2, MA.4.NSO.2.4. This is not a test score.</p>
            </article>
            <article className="card" style={{ padding: 18 }}>
              <p className="example-pill">Example data</p>
              <h3>Weekly Mastery Note</h3>
              <p>Dec 7–Dec 13, 2026. 5 sessions, 48 problems, 1h 40m. Fractions mastered. Multiplication still building.</p>
              <Link href="/demo/note">Open the example note</Link>
            </article>
            <article className="card" style={{ padding: 18 }}>
              <p className="example-pill">Example data</p>
              <h3>Portfolio PDF</h3>
              <p>A Florida home-education portfolio summary. Print or save as PDF. It is a practice record, not an evaluation outcome.</p>
              <Link href="/demo/note">Open the example portfolio</Link>
            </article>
          </div>
        </section>

        <section className="shell trust-wrap">
          <TrustBanner />
        </section>

        <section className="band-blue">
          <div className="section-wrap">
            <div className="section-heading">
              <h2>What a week looks like</h2>
            </div>
            <div className="step-grid three">
              {steps.map((step) => (
                <article className="step" key={step.n}>
                  <div className="step-kicker">
                    <span className="step-number">{step.n}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="section-wrap">
            <div className="section-heading">
              <h2>Interest themes</h2>
              <p className="section-lede">
                Sports, Space, Gaming, or Movies. The story changes. The numbers stay the same.
              </p>
            </div>
            <div className="theme-row">
              {(Object.keys(THEMES) as InterestId[]).map((id) => {
                const theme = THEMES[id];
                return (
                  <article
                    key={id}
                    className="theme-card"
                    style={{ background: theme.tint, borderColor: theme.border, color: theme.ink }}
                  >
                    <ThemeArt id={id} size={48} />
                    <b>{theme.name}</b>
                    <span>{theme.scene}</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="band-green">
          <div className="section-wrap">
            <div className="step-grid three">
              <article className="step">
                <h3>Calm Mode</h3>
                <p>
                  If a child misses again and again, Saige says “Let’s take a breath and look at it
                  together,” then walks the same problem one small step at a time. The clock stays hidden.
                </p>
              </article>
              <article className="step">
                <h3>Mistakes stay amber</h3>
                <p>
                  A miss shows “Not yet. Here’s a hint.” Child screens do not use red. Mastered work is
                  leaf green.
                </p>
              </article>
              <article className="step">
                <h3>Your portfolio</h3>
                <p>
                  Print or save a Florida home-education portfolio summary. It is a practice record, not a
                  formal evaluation. It prints in black and white.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="shell" style={{ paddingBottom: 8 }}>
          <article className="card" style={{ padding: 18 }}>
            <h2>Kids&apos; Promise</h2>
            <p>No ads. No AI chat for children. We don&apos;t sell children&apos;s data. No upsells or purchase prompts shown to children.</p>
            <p><a href="/pricing">Proposed prices</a></p>
          </article>
        </section>
        <section id="pricing">
          <div className="section-wrap">
            <div className="section-heading">
              <h2>Proposed prices</h2>
              <p className="section-lede">
                These figures are a proposal. Saige does not collect a card.
              </p>
            </div>
            <div className="price-row">
              {prices.map((tier) => (
                <article className="card price-card" key={tier.name}>
                  <p className="proposed-pill">Proposed</p>
                  <h3>{tier.name}</h3>
                  <p className="price-figure">{tier.price}</p>
                  <p>{tier.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell">
          <p>Saige · Small steps. Real understanding.</p>
          <p>Florida B.E.S.T. benchmarks, grades 2–5. Example child: Leo, grade 4.</p>
        </div>
      </footer>
    </>
  );
}
