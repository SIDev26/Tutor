"use client";

import { useEffect, useRef } from "react";
import { track, type AnalyticsEvent } from "@/saige/analytics";

export function TrackVisit({ event }: { event: AnalyticsEvent }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    track(event);
  }, [event]);
  return null;
}
