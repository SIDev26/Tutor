import type { InterestId } from "@/lib/interest";

export function ThemeArt({ id, size = 28 }: { id: InterestId; size?: number }) {
  if (id === "space") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="26" r="9" fill="#e6e4fa" stroke="#4338ca" strokeWidth="2.5" />
        <ellipse cx="24" cy="26" rx="18" ry="5.5" transform="rotate(-20 24 26)" fill="none" stroke="#4338ca" strokeWidth="2.5" />
        <circle cx="42" cy="7" r="3" fill="#ffd22e" />
      </svg>
    );
  }
  if (id === "gaming") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <rect x="6" y="15" width="36" height="23" rx="4" fill="#d8e9ed" stroke="#0e7490" strokeWidth="2.5" />
        <path d="M16 22V32 M11 27H21" fill="none" stroke="#0e7490" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="31" cy="30" r="2.2" fill="#0e7490" />
        <circle cx="36.5" cy="24.5" r="2.2" fill="#0e7490" />
        <circle cx="42" cy="7" r="3" fill="#ffd22e" />
      </svg>
    );
  }
  if (id === "movies") {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <rect x="7" y="22" width="34" height="20" rx="4" fill="#f0dbf2" stroke="#a21caf" strokeWidth="2.5" />
        <rect x="7" y="12" width="34" height="8" rx="4" fill="#f0dbf2" stroke="#a21caf" strokeWidth="2.5" />
        <path d="M17 12.5 L13.5 19.5 M27 12.5 L23.5 19.5 M37 12.5 L33.5 19.5" fill="none" stroke="#a21caf" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="42" cy="7" r="3" fill="#ffd22e" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="26" r="15" fill="#ffffff" stroke="#3b5b8c" strokeWidth="2.5" />
      <path d="M24 11V41 M9 26H39 M12.5 15.5 C18.5 20.5 18.5 31.5 12.5 36.5 M35.5 15.5 C29.5 20.5 29.5 31.5 35.5 36.5" fill="none" stroke="#3b5b8c" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="42" cy="7" r="3" fill="#ffd22e" />
    </svg>
  );
}
