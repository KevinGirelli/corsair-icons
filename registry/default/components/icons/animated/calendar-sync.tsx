"use client";
// Generated from icons/motion/calendar-sync.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarSync as CalendarSyncStatic } from "@/registry/default/components/icons/calendar-sync";

export const CalendarSync = /* @__PURE__ */ createAnimatedIcon(CalendarSyncStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4],
      origin: [16, 16],
      run: [
        [0, 0, 0, -180],
        [0.1, 0, 0, -212],
        [0.22, 0, 0, -148],
        [0.34, 0, 0, -212],
        [0.46, 0, 0, -200, 0.76],
        [0.72, 0, 0, -24, 0.76],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2, 5, 6, 7],
      run: [
        [0],
        [0.04],
        [0.14, -1],
        [0.26, 0.2],
        [0.38, -1],
        [0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { CalendarSync as CalendarSyncIcon };
