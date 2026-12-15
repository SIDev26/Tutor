export type AnalyticsEvent =
  | "hero_click"
  | "demo_start"
  | "demo_complete"
  | "placement_start"
  | "placement_complete"
  | "account_created"
  | "trial_start"
  | "benchmarks_opened";

type Payload = Record<string, string | number | boolean>;

/**
 * Vercel Analytics custom events. Props stay free of child names, emails, and ids.
 * The call is a no-op until the project’s Analytics script is on the page.
 */
export function track(name: AnalyticsEvent, data?: Payload) {
  if (typeof window === "undefined") return;
  const va = (window as unknown as { va?: (method: string, payload: { name: string; data?: Payload }) => void }).va;
  if (typeof va === "function") va("event", { name, data });
}
