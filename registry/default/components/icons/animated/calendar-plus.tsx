"use client";
// Generated from icons/motion/calendar-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarPlus as CalendarPlusStatic } from "@/registry/default/components/icons/calendar-plus";

export const CalendarPlus = /* @__PURE__ */ createAnimatedIcon(CalendarPlusStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [19, 18],
      run: [
        [0],
        [0.08, 0, 0, 0, 0.8],
        [0.17, 0, 0, 0, 1.05],
        [0.28, 0, 0, 0, 0.8],
        [0.38, 0, 0, 0, 1.03],
        [0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3, 4, 5],
      origin: [3, 21],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, 0, 1, 0.92],
        [0.74, 0, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.24],
        [0.36, 0, 1.5],
        [0.46, 0, 1.5],
        [0.58, 0, -0.4],
        [0.68, 0, -0.4],
        [0.76, 0, 1.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { CalendarPlus as CalendarPlusIcon };
