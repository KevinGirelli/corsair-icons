"use client";
// Generated from icons/motion/calendar-arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarArrowUp as CalendarArrowUpStatic } from "@/registry/default/components/icons/calendar-arrow-up";

export const CalendarArrowUp = /* @__PURE__ */ createAnimatedIcon(CalendarArrowUpStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      run: [
        [0],
        [0.1, 0, 0.8],
        [0.24, 0, -0.8],
        [0.32, 0, -0.8],
        [0.46, 0, 1.4],
        [0.54, 0, 1.4],
        [0.72, 0, -1.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
    {
      parts: [1, 3, 4, 5],
      run: [
        [0],
        [0.3],
        [0.46, 0, 1],
        [0.56, 0, 1.3],
        [0.72, 0, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.5],
    },
  ],
});
export { CalendarArrowUp as CalendarArrowUpIcon };
