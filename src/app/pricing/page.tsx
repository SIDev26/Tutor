import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { TrustBanner } from "@/components/TrustBanner";

const prices = [
  ["Placement check", "Free", "The diagnostic, before any paid plan."],
  ["Plus", "$24/mo or $199/yr", "Proposed family price for ongoing practice."],
  ["Mastery (ESA)", "$399", "Proposed. Not an ESA approval."],
  ["Microschool", "$120/seat", "Proposed seat price for a small school."],
];

export default function PricingPage() {
  return (
    <>
      <PublicHeader />
      <main className="shell page-main">
        <h1>Proposed prices</h1>
        <p className="lede">These figures are a proposal. Saige does not collect a card.</p>
        <TrustBanner />
        <section className="card" style={{ marginTop: 16, padding: 18 }}>
          <h2>Kids&apos; Promise</h2>
          <p>No ads. No AI chat for children. We don&apos;t sell children&apos;s data. No upsells or purchase prompts shown to children.</p>
        </section>
        <div className="price-row" style={{ marginTop: 16 }}>
          {prices.map(([name, price, detail]) => (
            <article className="card price-card" key={name}>
              <p className="proposed-pill">Proposed</p>
              <h3>{name}</h3>
              <p className="price-figure">{price}</p>
              <p>{detail}</p>
            </article>
          ))}
        </div>
        <p style={{ marginTop: 16 }}>
          <Link href="/register?next=trial">Start 14-day trial</Link>
          {" · "}
          <Link href="/register">Create a parent account</Link>
        </p>
      </main>
    </>
  );
}
