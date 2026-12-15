"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { DemoCompare } from "@/components/saige/DemoCompare";
import { DemoParentDashboard } from "@/components/saige/DemoParentDashboard";
import { track } from "@/saige/analytics";

const DemoPlayer = dynamic(() => import("@/components/saige/DemoPlayer").then((mod) => mod.DemoPlayer), { ssr: false });

const TABS = [
  { id: "practice", label: "1 · Customized learning" },
  { id: "parent", label: "2 · Parent dashboard" },
  { id: "compare", label: "3 · How Leo ranks" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function DemoShowcase({ embedded = false }: { embedded?: boolean }) {
  const [tab, setTab] = useState<TabId>("practice");

  useEffect(() => {
    if (embedded) return;
    const read = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "practice") setTab("practice");
      if (hash === "parent" || hash === "progress" || hash === "portfolio") setTab("parent");
      if (hash === "compare" || hash === "ranks") setTab("compare");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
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
            <h2>Customized learning</h2>
            <p>Tennis, Space, or Animals. The story changes. The numbers do not. A short quick check uses the same world. No account, no chat, and no price.</p>
            <Link className="btn" href="/demo?theme=tennis" onClick={() => track("demo_start")}>Open themed practice</Link>
          </article>
        ) : (
          <DemoPlayer />
        )
      )}
      {tab === "parent" && <DemoParentDashboard compareHref={embedded ? "/demo#compare" : "#compare"} />}
      {tab === "compare" && <DemoCompare />}
    </section>
  );
}
