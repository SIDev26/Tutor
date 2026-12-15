import { redirect } from "next/navigation";
import { BrandLockup } from "@/components/BrandLockup";
import { readParent } from "@/server/auth";

export const dynamic = "force-dynamic";

export default async function ParentLayout({ children }: { children: React.ReactNode }) {
  const parent = await readParent();
  if (!parent) redirect("/login");
  return (
    <div>
      <header className="site-header no-print">
        <div className="header-inner">
          <BrandLockup href="/parent" />
          <div className="header-actions text-sm">
            <span className="text-[var(--muted)]">{parent.name}</span>
            {parent.role === "ADMIN" && <a className="underline" href="/admin">Admin</a>}
            <form method="post" action="/api/auth/logout">
              <button className="btn-quiet" type="submit">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      <div className="shell page-main">{children}</div>
    </div>
  );
}
