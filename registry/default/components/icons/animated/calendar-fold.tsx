"use client";
// Generated from icons/motion/calendar-fold.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarFold as CalendarFoldStatic } from "@/registry/default/components/icons/calendar-fold";

export const CalendarFold = /* @__PURE__ */ createAnimatedIcon(CalendarFoldStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 3],
      run: [
        [0],
        [0.22, 0, 0, 2, 0.98, 0.93],
        [0.4, 0, 0, 3.5, 0.97, 0.86],
        [0.58, 0, 0, 2.5, 0.97, 0.86],
        [0.7, 0, 0, -1, 1, 1.05],
        [0.8, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.627],
        [0.722, 0, -1.5],
        [0.95],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.05],
        [0.677],
        [0.772, 0, -1.5],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CalendarFold as CalendarFoldIcon };
