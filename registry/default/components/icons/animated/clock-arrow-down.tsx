"use client";
// Generated from icons/motion/clock-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClockArrowDown as ClockArrowDownStatic } from "@/registry/default/components/icons/clock-arrow-down";

export const ClockArrowDown = /* @__PURE__ */ createAnimatedIcon(ClockArrowDownStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      run: [
        [0],
        [0.07, 0, 0.7],
        [0.18, 0, 0.7],
        [0.25, 0, 1.3],
        [0.36, 0, 1.3],
        [0.43, 0, 2],
        [0.6, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.07, 0, 0, 12],
        [0.18, 0, 0, 12],
        [0.25, 0, 0, 24],
        [0.36, 0, 0, 24],
        [0.43, 0, 0, 36],
        [0.6, 0, 0, 36],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.07, 0, 0, 3],
        [0.18, 0, 0, 3],
        [0.25, 0, 0, 6],
        [0.36, 0, 0, 6],
        [0.43, 0, 0, 9],
        [0.6, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ClockArrowDown as ClockArrowDownIcon };
