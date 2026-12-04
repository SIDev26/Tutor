import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";

const week = [
  {
    n: "01",
    tile: "tile-blue",
    icon: "child",
    text: "You add a child with a nickname and a grade. No child email.",
  },
  {
    n: "02",
    tile: "tile-green",
    icon: "check",
    text: "They take a short diagnostic. About ten questions.",
  },
  {
    n: "03",
    tile: "tile-amber",
    icon: "plan",
    text: "You approve or change the plan. Practice waits for that.",
  },
  {
    n: "04",
    tile: "tile-blue",
    icon: "practice",
    text: "Daily work stays on frontier skills, with review mixed in.",
  },
  {
    n: "05",
    tile: "tile-green",
    icon: "record",
    text: "You get a plain weekly note, alerts, and a portfolio export.",
  },
] as const;

const points = [
  {
    n: "01",
    tile: "tile-blue",
    icon: "map",
    title: "The map",
    text: "Addition and subtraction with regrouping, place value, multiplication facts, and introductory fractions. About twenty skills, grades 2–4.",
  },
  {
    n: "02",
    tile: "tile-amber",
    icon: "mistake",
    title: "The mistake, named",
    text: "Wrong answers are tied to a specific mix-up, like skipping a trade of ten or flipping a fraction. The child sees a short written explanation.",
  },
  {
    n: "03",
    tile: "tile-green",
    icon: "folder",
    title: "The record is yours",
    text: "No third-party analytics. Delete a child's record when you want. Export CSV or a printable PDF for a homeschool portfolio.",
  },
] as const;

function Icon({ name }: { name: string }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "child") {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3" />
        <path d="M5 19c1.2-3 3.4-4.5 7-4.5S17.8 16 19 19" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...common}>
        <rect x="5" y="3.5" width="14" height="17" rx="2" />
        <path d="M8.5 12.5l2.2 2.2 4.8-5" />
      </svg>
    );
  }
  if (name === "plan") {
    return (
      <svg {...common}>
        <path d="M8 4h8" />
        <path d="M8 8h8" />
        <path d="M8 12h5" />
        <rect x="4" y="2" width="16" height="20" rx="2" />
      </svg>
    );
  }
  if (name === "practice") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4.5l3 2" />
      </svg>
    );
  }
  if (name === "record") {
    return (
      <svg {...common}>
        <path d="M7 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5h-10.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5z" />
        <path d="M14 3.5V9h5.5" />
      </svg>
    );
  }
  if (name === "map") {
    return (
      <svg {...common}>
        <path d="M4 7.5l5-2 6 2 5-2v11l-5 2-6-2-5 2z" />
        <path d="M9 5.5v11" />
        <path d="M15 7.5v11" />
      </svg>
    );
  }
  if (name === "mistake") {
    return (
      <svg {...common}>
        <path d="M12 4l8 14H4z" />
        <path d="M12 10v3.5" />
        <path d="M12 16.5h.01" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M4 8.5h6l2 2h8v9H4z" />
      <path d="M4 8.5V6.8A1.8 1.8 0 0 1 5.8 5H10" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <PublicHeader />
      <main>
        <section className="hero">
          <img
            className="hero-art"
            src="/hero-family.png"
            alt="A parent and child at a table with fraction tiles, a blue notebook, and an apple"
          />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow">Grades 2–4 · homeschool pilot</p>
            <h1>
              A parent decides
              <br />
              <span>what gets practiced next.</span>
            </h1>
            <p className="hero-copy">
              Beacon places a child on a short Common Core skill map, then gives 15–20 minutes of
              practice on the skills that are actually ready. Mastery comes from the attempts, not from a
              model. Explanations are written ahead of time. Nothing here chats with a child.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/register">
                Start a household <Arrow />
              </Link>
              <Link className="btn-quiet" href="/login">I already have an account</Link>
            </div>
          </div>
        </section>

        <section className="band-blue">
          <div className="section-wrap">
            <div className="section-heading">
              <h2>What a week looks like</h2>
            </div>
            <div className="step-grid">
              {week.map((step) => (
                <article className="step" key={step.n}>
                  <div className="step-kicker">
                    <div className={`step-symbol ${step.tile}`}>
                      <Icon name={step.icon} />
                    </div>
                    <span className="step-number">{step.n}</span>
                  </div>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band-green">
          <div className="section-wrap">
            <div className="step-grid three">
              {points.map((point) => (
                <article className="step" key={point.n}>
                  <div className="step-kicker">
                    <div className={`step-symbol ${point.tile}`}>
                      <Icon name={point.icon} />
                    </div>
                    <span className="step-number">{point.n}</span>
                  </div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
