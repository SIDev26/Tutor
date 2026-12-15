import type { WorldModule } from "@/demo/worlds/types";

export const world: WorldModule = {
  id: "tennis",
  name: "Tennis",
  readAloud: "Tennis",
  encouragement: "Keep your eye on the ball.",
  celebration: "Ace!",
  tokens: {
    primary: "#1f6b4a",
    secondary: "#f4d35e",
    accent: "#1c3d5a",
    background: "linear-gradient(180deg, #e7f6ee 0%, #f7f3e4 55%, #fff 100%)",
    surface: "#ffffff",
  },
  collectibles: [
    { id: "trophy", label: "Trophy" },
    { id: "racket", label: "Racket" },
    { id: "can", label: "Ball can" },
    { id: "badge", label: "Court badge" },
    { id: "plaque", label: "Grand-slam plaque" },
  ],
};

export function Icon() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="14" fill="#f4d35e" stroke="#1c3d5a" strokeWidth="2.5" />
      <path d="M14 18c6 4 14 4 20 0M14 30c6-4 14-4 20 0" fill="none" stroke="#1c3d5a" strokeWidth="2" />
    </svg>
  );
}

export function Scene() {
  return (
    <svg className="world-scene-svg" viewBox="0 0 640 220" aria-hidden="true">
      <rect x="70" y="36" width="500" height="150" rx="8" fill="#2f8f62" />
      <rect x="86" y="50" width="468" height="122" fill="none" stroke="#f7f3e4" strokeWidth="3" />
      <line x1="320" y1="50" x2="320" y2="172" stroke="#f7f3e4" strokeWidth="4" />
      <circle cx="250" cy="110" r="10" fill="#f4d35e" stroke="#1c3d5a" strokeWidth="2" />
    </svg>
  );
}

export function Dots({ index, total }: { index: number; total: number }) {
  return (
    <div className="world-dots" aria-label={`Question ${index} of ${total}`}>
      {Array.from({ length: total }, (_, dot) => (
        <span key={dot} className={dot < index ? "world-dot on" : "world-dot"} />
      ))}
    </div>
  );
}

export function MapArt() {
  return (
    <svg className="world-map" viewBox="0 0 460 88" role="img" aria-label="Tournament draw">
      <text x="8" y="20" fill="#1c3d5a" fontSize="18" fontFamily="DM Sans, sans-serif">Tournament draw</text>
      {["Numbers", "Fractions", "Patterns", "Measure"].map((label, index) => (
        <g key={label} transform={`translate(${8 + index * 112} 32)`}>
          <rect width="104" height="44" rx="8" fill="#ffffff" stroke="#1f6b4a" />
          <text x="52" y="28" textAnchor="middle" fill="#1c222b" fontSize="18" fontFamily="DM Sans, sans-serif">{label}</text>
        </g>
      ))}
    </svg>
  );
}

