export const WORLD_IDS = ["tennis", "space", "animals"] as const;
export type WorldId = (typeof WORLD_IDS)[number];

export const WORK_CARD = { background: "#ffffff", ink: "#1c222b" } as const;

export type WorldTokens = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
};

export type WorldModule = {
  id: WorldId;
  name: string;
  readAloud: string;
  encouragement: string;
  celebration: string;
  tokens: WorldTokens;
  collectibles: { id: string; label: string }[];
};
