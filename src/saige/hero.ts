export type HeroVariant = "current" | "placement" | "trial";

export function heroVariant(input?: { env?: string | null; search?: string }): HeroVariant {
  const query = new URLSearchParams(input?.search ?? "").get("hero");
  if (query === "current" || query === "placement" || query === "trial") return query;
  if (input?.env === "current" || input?.env === "placement" || input?.env === "trial") return input.env;
  return "placement";
}
