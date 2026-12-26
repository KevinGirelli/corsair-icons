"use client";
// Generated from icons/motion/calendar-chevrons-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CalendarChevronsRight as CalendarChevronsRightStatic } from "@/registry/default/components/icons/calendar-chevrons-right";

export const CalendarChevronsRight = /* @__PURE__ */ createAnimatedIcon(CalendarChevronsRightStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1, 3, 4, 5],
      run: [
        [0],
        [0.12, -0.8],
        [0.24, 0.9],
        [0.36, 0.3],
        [0.48, -1.3],
        [0.64, 1.4],
        [0.72, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.133],
        [0.247, 1.1],
        [0.38, 0.4],
        [0.494, 0.2],
        [0.627, 2],
        [0.703, 1.6],
        [0.95],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.05],
        [0.183],
        [0.297, 1.1],
        [0.43, 0.4],
        [0.544, 0.2],
        [0.677, 2],
        [0.753, 1.6],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { CalendarChevronsRight as CalendarChevronsRightIcon };
