import type { WorldModule } from "@/demo/worlds/types";

export const world: WorldModule = {
  id: "space",
  name: "Space",
  readAloud: "Space",
  encouragement: "Steady course.",
  celebration: "Liftoff!",
  tokens: {
    primary: "#3d4db8",
    secondary: "#ffd22e",
    accent: "#5b4db8",
    background: "linear-gradient(180deg, #e8eaff 0%, #f4f1ea 60%, #fff 100%)",
    surface: "#ffffff",
  },
  collectibles: [
    { id: "helmet", label: "Helmet" },
    { id: "rocket", label: "Rocket" },
    { id: "chart", label: "Star chart" },
    { id: "rock", label: "Moon rock" },
    { id: "patch", label: "Mission patch" },
  ],
};

export function Icon() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 6l6 16h-4l2 14-8-10 4-4-6-16z" fill="#ffd22e" stroke="#3d4db8" strokeWidth="2" />
      <circle cx="38" cy="12" r="3" fill="#ffd22e" />
    </svg>
  );
}

export function Scene() {
  return (
    <svg className="world-scene-svg" viewBox="0 0 640 220" aria-hidden="true">
      <rect width="640" height="220" fill="#e8eaff" />
      <circle cx="90" cy="48" r="3" fill="#ffd22e" />
      <circle cx="180" cy="30" r="2" fill="#3d4db8" />
      <circle cx="520" cy="40" r="3" fill="#ffd22e" />
      <circle cx="430" cy="70" r="16" fill="#f7f3e4" stroke="#3d4db8" strokeWidth="2" />
      <path d="M300 170l18-46h-10l8-28-22 34h10z" fill="#3d4db8" />
    </svg>
  );
}

export function Dots({ index, total }: { index: number; total: number }) {
  return (
    <div className="world-dots stars" aria-label={`Question ${index} of ${total}`}>
      {Array.from({ length: total }, (_, dot) => (
        <span key={dot} className={dot < index ? "world-star on" : "world-star"} />
      ))}
    </div>
  );
}

export function MapArt() {
  return (
    <svg className="world-map" viewBox="0 0 460 88" role="img" aria-label="Star chart">
      <text x="8" y="20" fill="#3d4db8" fontSize="18" fontFamily="DM Sans, sans-serif">Star chart</text>
      {["Numbers", "Fractions", "Patterns", "Measure"].map((label, index) => (
        <g key={label} transform={`translate(${8 + index * 112} 32)`}>
          <rect width="104" height="44" rx="22" fill="#ffffff" stroke="#3d4db8" />
          <text x="52" y="28" textAnchor="middle" fill="#1c222b" fontSize="18" fontFamily="DM Sans, sans-serif">{label}</text>
        </g>
      ))}
    </svg>
  );
}
