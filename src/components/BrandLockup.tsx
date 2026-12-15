import Link from "next/link";

export function BrandLockup({ href = "/" }: { href?: string }) {
  return (
    <Link className="brand-lockup" href={href}>
      <img src="/saige-logo.svg" alt="Saige" />
    </Link>
  );
}
