"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PublicHeader } from "@/components/PublicHeader";
import { ComparisonTracker } from "@/components/saige/ComparisonTracker";
import { TrustBanner } from "@/components/TrustBanner";

const TABS = [
  { id: "practice", label: "1 · Themed practice" },
  { id: "progress", label: "2 · Progress comparison" },
  { id: "portfolio", label: "3 · Portfolio and weekly note" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function DemoHubPage() {
  const [tab, setTab] = useState<TabId>("practice");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "practice" || hash === "progress" || hash === "portfolio") setTab(hash);
  }, []);

  return (
    <>
      <PublicHeader />
      <main className="shell page-main demo-hub">
        <p className="example-pill">Example data</p>
        <h1>Try the demo as Leo, grade 4.</h1>
        <p className="lede">
          No account. Nothing you do here is saved. Leo is an example child, not a real student.
          Three parts of Saige are one tap away.
        </p>
        <div className="demo-tabs" role="tablist" aria-label="Demo">
          {TABS.map((item) => (
            <button
              key={item.id}
              id={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              className={tab === item.id ? "on" : undefined}
              onClick={() => {
                setTab(item.id);
                window.history.replaceState(null, "", `#${item.id}`);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        {tab === "practice" && (
          <article className="card demo-card">
            <h2>Personalized, themed practice</h2>
            <p>
              Sports, Space, Gaming, or Movies. The story changes. The numbers do not. A miss is amber.
              A second miss opens Calm Mode. There is no chat box and no price.
            </p>
            <Link className="btn" href="/demo/practice">Open themed practice</Link>
          </article>
        )}
        {tab === "progress" && (
          <>
            <TrustBanner />
            <ComparisonTracker childName="Leo" grade={4} mastered={14} example today="2026-12-14" />
          </>
        )}
        {tab === "portfolio" && (
          <article className="card demo-card">
            <h2>Florida portfolio and Weekly Mastery Note</h2>
            <p>
              A two-minute parent note for Dec 7–Dec 13, 2026, plus a home-education portfolio summary.
              It is example data. It prints in black and white. It is not an evaluation outcome.
            </p>
            <Link className="btn" href="/demo/note">Open the note and portfolio</Link>
          </article>
        )}
        <p className="demo-foot">
          Ready to keep a real record? <Link href="/register">Create a parent account</Link>.
        </p>
      </main>
    </>
  );
}
