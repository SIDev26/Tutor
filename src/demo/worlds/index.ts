import type { WorldId } from "@/demo/worlds/types";

export function loadWorld(id: WorldId) {
  if (id === "space") return import("./space");
  if (id === "animals") return import("./animals");
  return import("./tennis");
}

export function worldFromQuery(value: string | null): WorldId {
  if (value === "space" || value === "animals" || value === "tennis") return value;
  return "tennis";
}
