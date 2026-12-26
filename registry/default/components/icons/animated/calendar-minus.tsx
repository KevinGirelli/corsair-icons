"use client";
// Generated from icons/motion/calendar-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarMinus as CalendarMinusStatic } from "@/registry/default/components/icons/calendar-minus";

export const CalendarMinus = /* @__PURE__ */ createAnimatedIcon(CalendarMinusStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [19, 18],
      run: [
        [0],
        [0.09, 0, -0.9],
        [0.18],
        [0.27, 0, -0.9],
        [0.36],
        [0.54, 0, 1.2, 12],
        [0.74, 0, 1.3, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 3, 4],
      origin: [3, 21],
      run: [
        [0],
        [0.4],
        [0.58, 0, 0, 0, 1, 0.91],
        [0.74, 0, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { CalendarMinus as CalendarMinusIcon };
