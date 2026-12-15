export type StepMarkState = "ready" | "mastery" | "calm";

const READY = ["#1c59e4", "#1c59e4", "#1c59e4", "#c9dcfb", "#1c59e4", "#f4a437"] as const;
const CALM = ["#c9dcfb", "#c9dcfb", "#c9dcfb", "#a9c6f8", "#c9dcfb", "#c9dcfb"] as const;

export function StepMark({
  state = "ready",
  size = 40,
  title,
}: {
  state?: StepMarkState;
  size?: number;
  title?: string;
}) {
  const label =
    title ??
    (state === "mastery"
      ? "Saige step mark, mastery nod"
      : state === "calm"
        ? "Saige step mark, calm"
        : "Saige step mark");
  const fill = state === "calm" ? CALM : READY;
  const lift = state === "mastery" ? -9 : 0;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={label}
      style={{ overflow: "visible", display: "block" }}
    >
      {state === "mastery" && (
        <>
          <defs>
            <radialGradient id="saige-halo">
              <stop offset="0" stopColor="#f4a437" stopOpacity="0.6" />
              <stop offset="0.55" stopColor="#ffd22e" stopOpacity="0.25" />
              <stop offset="1" stopColor="#ffd22e" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="82" cy="10" r="26" fill="url(#saige-halo)" />
          <path
            transform="translate(95 2)"
            d="M0 -4.5 Q0 0 4.5 0 Q0 0 0 4.5 Q0 0 -4.5 0 Q0 0 0 -4.5Z"
            fill="#ffd22e"
          />
          <path
            transform="translate(57 2)"
            d="M0 -3 Q0 0 3 0 Q0 0 0 3 Q0 0 -3 0 Q0 0 0 -3Z"
            fill="#f4a437"
          />
        </>
      )}
      <rect x="4" y="68" width="28" height="28" rx="8" fill={fill[0]} />
      <rect x="36" y="68" width="28" height="28" rx="8" fill={fill[1]} />
      <rect x="68" y="68" width="28" height="28" rx="8" fill={fill[2]} />
      <rect x="36" y="36" width="28" height="28" rx="8" fill={fill[3]} />
      <rect x="68" y="36" width="28" height="28" rx="8" fill={fill[4]} />
      <rect x="68" y={4 + lift} width="28" height="28" rx="8" fill={fill[5]} />
    </svg>
  );
}
