import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { TrustBanner } from "@/components/TrustBanner";

export default function PricingPage() {
  return (
    <>
      <PublicHeader />
      <main className="shell page-main">
        <h1>Plans</h1>
        <p className="lede">Start with a free placement check. A paid plan is per child. Saige does not collect a card on this page.</p>
        <TrustBanner />
        <div className="price-row" style={{ marginTop: 16 }}>
          <article className="card price-card">
            <h3>Free</h3>
            <p className="price-figure">Placement check</p>
            <p>The placement check and the gap report. No card.</p>
            <p>
              <Link className="btn" href="/register?next=placement">Find your child&apos;s starting point</Link>
            </p>
          </article>
          <article className="card price-card" style={{ borderColor: "var(--primary)" }}>
            <p className="proposed-pill">Best value</p>
            <h3>Saige plan</h3>
            <p className="price-figure">$399/year</p>
            <p>About $33.25/month, or $39/month. Per child.</p>
            <p>Annual saves about two months versus 12 monthly payments of $39 ($468).</p>
            <p>
              Daily 15-minute Florida B.E.S.T. math practice in the child&apos;s chosen world. The weekly two-minute parent note with what to tell your child. The parent dashboard with same-question comparisons. The Florida home-education portfolio.
            </p>
            <p>
              <Link className="btn" href="/register?next=placement">Find your child&apos;s starting point</Link>
            </p>
          </article>
          <article className="card price-card">
            <h3>Siblings</h3>
            <p className="price-figure">$199/year</p>
            <p>Each additional child, or $19/month.</p>
            <p>
              <Link className="btn" href="/register?next=placement">Find your child&apos;s starting point</Link>
            </p>
          </article>
        </div>
        <p style={{ marginTop: 16 }}>Schools and home-education groups: contact us.</p>
      </main>
    </>
  );
}
