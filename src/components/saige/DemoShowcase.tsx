"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ComparisonTracker } from "@/components/saige/ComparisonTracker";
import { track } from "@/saige/analytics";
import { exampleMasteredCodes } from "@/saige/plan";

const DemoPlayer = dynamic(() => import("@/components/saige/DemoPlayer").then((mod) => mod.DemoPlayer), { ssr: false });

const TABS = [
  { id: "practice", label: "1 · Themed practice" },
  { id: "progress", label: "2 · Progress and grade level" },
  { id: "portfolio", label: "3 · Portfolio and weekly note" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function DemoShowcase({ embedded = false }: { embedded?: boolean }) {
  const [tab, setTab] = useState<TabId>("practice");

  useEffect(() => {
    if (embedded) return;
    const hash = window.location.hash.replace("#", "");
    if (hash === "practice" || hash === "progress" || hash === "portfolio") setTab(hash);
  }, [embedded]);

  return (
    <section className={embedded ? "demo-embed" : undefined} aria-label="Demo">
      {!embedded && <p className="example-pill">Example data</p>}
      <div className="demo-tabs" role="tablist" aria-label="Demo">
        {TABS.map((item) => (
          <button
            key={item.id}
            id={embedded ? undefined : item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={tab === item.id ? "on" : undefined}
            onClick={() => {
              setTab(item.id);
              if (!embedded) window.history.replaceState(null, "", `#${item.id}`);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      {tab === "practice" && (
        embedded ? (
          <article className="card demo-card">
            <h2>Personalized, themed practice</h2>
            <p>Tennis, Space, or Animals. The story changes. The numbers do not. No account, no chat, and no price.</p>
            <Link className="btn" href="/demo?theme=tennis" onClick={() => track("demo_start")}>Open themed practice</Link>
          </article>
        ) : (
          <DemoPlayer />
        )
      )}
      {tab === "progress" && (
        <ComparisonTracker
          childName="Leo"
          grade={4}
          masteredCodes={exampleMasteredCodes(4, 14)}
          startingMastered={6}
          example
          today="2026-12-14"
        />
      )}
      {tab === "portfolio" && (
        <article className="card demo-card">
          <h2>Florida portfolio and Weekly Mastery Note</h2>
          <p>A two-minute parent note and a home-education portfolio summary. Example data. It prints in black and white.</p>
          <Link className="btn" href="/demo/note">Open the note and portfolio</Link>
        </article>
      )}
    </section>
  );
}
