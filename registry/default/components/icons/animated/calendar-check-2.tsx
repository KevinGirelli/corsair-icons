"use client";
// Generated from icons/motion/calendar-check-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarCheck2 as CalendarCheck2Static } from "@/registry/default/components/icons/calendar-check-2";

export const CalendarCheck2 = /* @__PURE__ */ createAnimatedIcon(CalendarCheck2Static, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [6],
      origin: [18, 21],
      run: [
        [0],
        [0.16, 2, 0.6, 8],
        [0.26, 2, 0.6, 8],
        [0.42, -0.1, 0, -13],
        [0.54, 0.5, 0, 7],
        [0.66, 0, 0, 0, 0.94, 1.12],
        [0.76, 0, 0, 0, 0.94, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "", 0.5],
    },
    {
      parts: [10],
      run: [
        [0],
        [0.368],
        [0.46, 0, -1.4],
        [0.6808, 0, -1.4],
        [0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [7],
      run: [
        [0],
        [0.08],
        [0.448],
        [0.54, 0, -1.4],
        [0.7608, 0, -1.4],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CalendarCheck2 as CalendarCheck2Icon };
