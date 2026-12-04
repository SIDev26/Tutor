import Link from "next/link";

export function PublicHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">Beacon Math</Link>
        <nav className="header-actions" aria-label="Account">
          <Link className="btn-quiet" href="/login">Sign in</Link>
          <Link className="btn" href="/register">Create parent account</Link>
        </nav>
      </div>
    </header>
  );
}
