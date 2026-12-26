"use client";
// Generated from icons/motion/calendars.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Calendars as CalendarsStatic } from "@/registry/default/components/icons/calendars";

export const Calendars = /* @__PURE__ */ createAnimatedIcon(CalendarsStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [8, 22],
      run: [
        [0],
        [0.12, -1.5],
        [0.24, 0.9, -0.5],
        [0.42, 0, 0, 0, 1.02, 0.9],
        [0.54, 0, 0, 0, 1, 0.98],
        [0.66, 0, 0, 0, 1.02, 0.9],
        [0.78, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 4, 5],
      origin: [15, 17],
      run: [
        [0],
        [0.18],
        [0.32, 1.5, -1.4, 4],
        [0.44, 1.5, -1, 3],
        [0.6, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Calendars as CalendarsIcon };
