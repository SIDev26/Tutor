"use client";

import { useState } from "react";
import Link from "next/link";
import { BrandLockup } from "@/components/BrandLockup";

export function PublicHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header public-header">
      <div className="header-inner">
        <BrandLockup />
        <button
          className="nav-menu"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "header-actions open" : "header-actions"} aria-label="Site">
          <Link className="nav-link" href="/demo" onClick={() => setOpen(false)}>Try the example</Link>
          <Link className="nav-link" href="/our-method" onClick={() => setOpen(false)}>Our method</Link>
          <Link className="nav-link" href="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
          <Link className="btn-quiet" href="/login" onClick={() => setOpen(false)}>Sign in</Link>
          <Link className="btn" href="/register" onClick={() => setOpen(false)}>Create account</Link>
        </nav>
      </div>
    </header>
  );
}
