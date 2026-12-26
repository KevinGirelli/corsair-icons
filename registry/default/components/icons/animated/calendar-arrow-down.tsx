"use client";
// Generated from icons/motion/calendar-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarArrowDown as CalendarArrowDownStatic } from "@/registry/default/components/icons/calendar-arrow-down";

export const CalendarArrowDown = /* @__PURE__ */ createAnimatedIcon(CalendarArrowDownStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      run: [
        [0],
        [0.1, 0, -0.7],
        [0.2, 0, 0.7],
        [0.32, 0, 0.7],
        [0.44, 0, 1.4],
        [0.58, 0, 1.4],
        [0.76, 0, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3, 4],
      run: [
        [0],
        [0.14],
        [0.26, 0, 0.6],
        [0.38, 0, 0.6],
        [0.5, 0, 1.2],
        [0.64, 0, 1.2],
        [0.76, 0, 1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [5, 1],
      run: [
        [0],
        [0.14],
        [0.24, 0, 1.2],
        [0.36, 0, 0.4],
        [0.48, 0, 1.9],
        [0.62, 0, 1],
        [0.75, 0, 1.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CalendarArrowDown as CalendarArrowDownIcon };
