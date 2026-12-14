"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { track } from "@/saige/analytics";
import { heroVariant, type HeroVariant } from "@/saige/hero";

export function HeroActions({ envVariant }: { envVariant?: string | null }) {
  const [variant, setVariant] = useState<HeroVariant>(heroVariant({ env: envVariant }));

  useEffect(() => {
    setVariant(heroVariant({ env: envVariant, search: window.location.search }));
  }, [envVariant]);

  const placement = (asPrimary: boolean) => (
    <Link className={asPrimary ? "btn" : "btn-quiet"} href="/register?next=placement" onClick={() => track("hero_click", { cta: "placement" })}>
      Find your child&apos;s starting point: free placement check
    </Link>
  );
  const demo = (asPrimary: boolean) => (
    <Link className={asPrimary ? "btn" : "btn-quiet"} href="/demo" onClick={() => track("hero_click", { cta: "demo" })}>
      Try the demo (no account)
    </Link>
  );
  const trial = (asPrimary: boolean) => (
    <Link
      className={asPrimary ? "btn" : "trial-link"}
      href="/register?next=trial"
      onClick={() => {
        track("hero_click", { cta: "trial" });
        track("trial_start");
      }}
    >
      Start 14-day trial
    </Link>
  );

  const primary = variant === "trial" ? trial(true) : variant === "current" ? demo(true) : placement(true);
  const secondary = variant === "current" ? placement(false) : demo(false);
  const extra = variant === "trial" ? placement(false) : trial(false);

  return (
    <>
      <div className="hero-actions">
        {primary}
        {secondary}
      </div>
      <p className="trial-row">{extra}</p>
    </>
  );
}
