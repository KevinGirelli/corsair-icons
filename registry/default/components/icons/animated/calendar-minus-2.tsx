"use client";
// Generated from icons/motion/calendar-minus-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarMinus2 as CalendarMinus2Static } from "@/registry/default/components/icons/calendar-minus-2";

export const CalendarMinus2 = /* @__PURE__ */ createAnimatedIcon(CalendarMinus2Static, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 21],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.98, 1.06],
        [0.34, 0, 0, 0, 1.02, 0.95],
        [0.48, 0, 0, 0, 0.98, 1.06],
        [0.62, 0, 0, 0, 1.02, 0.95],
        [0.68, 0, 0, 0, 1.02, 0.95],
        [0.78, 0, 0, 0, 0.97, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [4],
      origin: [12, 15],
      run: [
        [0],
        [0.18, 0, -0.4, 0, 0.8, 1],
        [0.34, 0, 0.6, 0, 1.25, 1],
        [0.48, 0, -0.4, 0, 0.8, 1],
        [0.62, 0, 0.6, 0, 1.25, 1],
        [0.68, 0, 0.6, 0, 1.25, 1],
        [0.78, 0, -1.1, 0, 0.75, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CalendarMinus2 as CalendarMinus2Icon };
