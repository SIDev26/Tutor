"use client";

import { track } from "@/saige/analytics";

export function PlacementStartForm({ action, primary = false }: { action: string; primary?: boolean }) {
  return (
    <form method="post" action={action} onSubmit={() => track("placement_start")}>
      <input type="hidden" name="kind" value="DIAGNOSTIC" />
      <button className={primary ? "btn" : "btn-quiet"} type="submit">
        {primary ? "Start the free placement check" : "Start placement check"}
      </button>
    </form>
  );
}
