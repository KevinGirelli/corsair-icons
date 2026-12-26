"use client";
// Generated from icons/motion/calendar-x-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarX2 as CalendarX2Static } from "@/registry/default/components/icons/calendar-x-2";

export const CalendarX2 = /* @__PURE__ */ createAnimatedIcon(CalendarX2Static, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [19.5, 18.5],
      run: [
        [0, 0, 0, -180],
        [0.1, -0.4, 0, -200],
        [0.32, 2, 0.3, -82],
        [0.4, 2, 0.3, -90],
        [0.48, 2.2, 0.3, -80],
        [0.72, -0.4, 0, 10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0, 3, 4, 5],
      run: [
        [0],
        [0.12],
        [0.26, -1.3],
        [0.74, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CalendarX2 as CalendarX2Icon };
