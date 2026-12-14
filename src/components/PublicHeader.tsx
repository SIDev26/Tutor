import Link from "next/link";
import { BrandLockup } from "@/components/BrandLockup";

export function PublicHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandLockup />
        <nav className="header-actions" aria-label="Site">
          <Link className="nav-link" href="/demo">Try the example</Link>
          <Link className="nav-link" href="/#pricing">Pricing</Link>
          <Link className="btn-quiet" href="/login">Sign in</Link>
          <Link className="btn" href="/register">Create account</Link>
        </nav>
      </div>
    </header>
  );
}
