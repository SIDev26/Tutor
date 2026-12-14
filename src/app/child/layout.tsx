export const dynamic = "force-dynamic";

export default function ChildLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="child-shell">
      <div className="shell practice-column">{children}</div>
    </div>
  );
}
