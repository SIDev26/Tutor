"use client";

import Link from "next/link";
import { PublicHeader } from "@/components/PublicHeader";
import { DemoShowcase } from "@/components/saige/DemoShowcase";

export default function DemoHubPage() {
  return (
    <>
      <PublicHeader />
      <main className="shell page-main demo-hub">
        <h1>Try the demo as Leo, grade 4.</h1>
        <p className="lede">No account. Nothing you do here is saved. Leo is an example child, not a real student.</p>
        <DemoShowcase />
        <p className="demo-foot">
          <Link href="/register?next=placement">Find your child&apos;s starting point</Link>
        </p>
      </main>
    </>
  );
}
