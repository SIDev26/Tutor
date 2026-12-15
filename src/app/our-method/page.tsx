import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { TrustBanner } from "@/components/TrustBanner";

export default function OurMethodPage() {
  return (
    <>
      <PublicHeader />
      <main className="shell page-main">
        <h1>Our method</h1>
        <p className="lede">
          Saige finds a starting point on the Florida B.E.S.T. math map, then practices in short sessions. It keeps a record for the parent. It does not chat with a child.
        </p>
        <TrustBanner />
        <div className="step-grid three" style={{ marginTop: 18 }}>
          <article className="card" style={{ padding: 18 }}>
            <h2>Placement check</h2>
            <p>A free check for grades 2–5. It stops at 15 items or 14 minutes. The parent sees the starting point before practice.</p>
          </article>
          <article className="card" style={{ padding: 18 }}>
            <h2>Short practice</h2>
            <p>Ten, fifteen, or twenty minutes. The story can follow Tennis, Space, or Animals. The numbers stay the same.</p>
          </article>
          <article className="card" style={{ padding: 18 }}>
            <h2>A miss gets a hint</h2>
            <p>A miss shows “Not yet. Here’s a hint.” If misses continue, Calm Mode walks the same problem one step at a time. Child screens do not use red.</p>
          </article>
          <article className="card" style={{ padding: 18 }}>
            <h2>The weekly note</h2>
            <p>A two-minute note for the parent: time, problems, and which skills are still building. It includes a few things to say. It is a practice note, not an evaluation.</p>
          </article>
          <article className="card" style={{ padding: 18 }}>
            <h2>Same questions</h2>
            <p>The parent can see an example child next to published results for the same released questions. That view is not an official score and not a percentile.</p>
          </article>
          <article className="card" style={{ padding: 18 }}>
            <h2>Home-education portfolio</h2>
            <p>A Florida home-education portfolio summary the parent can print. It is a practice record, not a formal evaluation.</p>
          </article>
        </div>
        <p style={{ marginTop: 18 }}>
          <Link className="btn" href="/register?next=placement">Find your child&apos;s starting point</Link>
        </p>
      </main>
    </>
  );
}
