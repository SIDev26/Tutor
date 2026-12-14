import { SaigePlayer } from "@/components/saige/Player";

export default function DemoPracticePage() {
  return (
    <div className="child-shell">
      <div className="shell practice-column">
        <SaigePlayer demo grade={4} name="Leo" />
      </div>
    </div>
  );
}
