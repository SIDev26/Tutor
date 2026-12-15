import type { WorldModule } from "@/demo/worlds/types";

export const world: WorldModule = {
  id: "animals",
  name: "Animals",
  readAloud: "Animals",
  encouragement: "Follow the tracks.",
  celebration: "Nice track!",
  tokens: {
    primary: "#2f6b4f",
    secondary: "#e0a106",
    accent: "#6b4a2f",
    background: "linear-gradient(180deg, #f3f7ef 0%, #fff6e8 58%, #fff 100%)",
    surface: "#ffffff",
  },
  collectibles: [
    { id: "paw", label: "Paw badge" },
    { id: "notebook", label: "Field notebook" },
    { id: "glass", label: "Binoculars" },
    { id: "marker", label: "Trail marker" },
    { id: "crest", label: "Habitat crest" },
  ],
};

export function Icon() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="16" cy="16" r="5" fill="#e0a106" />
      <circle cx="32" cy="16" r="5" fill="#e0a106" />
      <circle cx="12" cy="28" r="4" fill="#2f6b4f" />
      <circle cx="36" cy="28" r="4" fill="#2f6b4f" />
      <ellipse cx="24" cy="32" rx="8" ry="6" fill="#6b4a2f" />
    </svg>
  );
}

export function Scene() {
  return (
    <svg className="world-scene-svg" viewBox="0 0 640 220" aria-hidden="true">
      <rect width="640" height="140" fill="#f3f7ef" />
      <path d="M0 140h640v80H0z" fill="#e7f0df" />
      <circle cx="120" cy="150" r="6" fill="#6b4a2f" />
      <circle cx="148" cy="142" r="6" fill="#6b4a2f" />
      <circle cx="176" cy="154" r="6" fill="#6b4a2f" />
      <path d="M470 150c20-40 50-40 70 0" fill="#2f6b4f" />
      <rect x="498" y="150" width="8" height="28" fill="#6b4a2f" />
    </svg>
  );
}

export function Dots({ index, total }: { index: number; total: number }) {
  return (
    <div className="world-dots paws" aria-label={`Question ${index} of ${total}`}>
      {Array.from({ length: total }, (_, dot) => (
        <span key={dot} className={dot < index ? "world-paw on" : "world-paw"} />
      ))}
    </div>
  );
}

export function MapArt() {
  return (
    <svg className="world-map" viewBox="0 0 460 88" role="img" aria-label="Trail map">
      <text x="8" y="20" fill="#2f6b4f" fontSize="18" fontFamily="DM Sans, sans-serif">Trail map</text>
      {["Numbers", "Fractions", "Patterns", "Measure"].map((label, index) => (
        <g key={label} transform={`translate(${8 + index * 112} 32)`}>
          <rect width="104" height="44" rx="8" fill="#ffffff" stroke="#6b4a2f" />
          <text x="52" y="28" textAnchor="middle" fill="#1c222b" fontSize="18" fontFamily="DM Sans, sans-serif">{label}</text>
        </g>
      ))}
    </svg>
  );
}
