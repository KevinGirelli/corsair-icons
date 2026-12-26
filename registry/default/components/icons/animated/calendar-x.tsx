"use client";
// Generated from icons/motion/calendar-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarX as CalendarXStatic } from "@/registry/default/components/icons/calendar-x";

export const CalendarX = /* @__PURE__ */ createAnimatedIcon(CalendarXStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [4, 5],
      origin: [12, 15],
      run: [
        [0],
        [0.16, 0, 1, 0, 0.75],
        [0.36, 0, 1, 0, 0.75],
        [0.48, 0, -0.4, 0, 1.2],
        [0.56, 0, -0.4, 8, 1.2],
        [0.64, 0, -0.4, -8, 1.2],
        [0.72, 0, 0, 5, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 21],
      run: [
        [0],
        [0.36],
        [0.47, 0, 0, 0, 0.95, 1.08],
        [0.74, 0, 0, 0, 0.96, 1.07],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.38],
        [0.5, 0, -2.2],
        [0.58, 0, -1.6],
        [0.66, 0, -2.2],
        [0.74, 0, -1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { CalendarX as CalendarXIcon };
