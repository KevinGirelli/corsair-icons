"use client";
// Generated from icons/motion/clock-arrow-right.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClockArrowRight as ClockArrowRightStatic } from "@/registry/default/components/icons/clock-arrow-right";

export const ClockArrowRight = /* @__PURE__ */ createAnimatedIcon(ClockArrowRightStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [14, 18],
      run: [
        [0],
        [0.12, -0.8],
        [0.26, 1.2, 0, -8],
        [0.38, 2, 0, -3],
        [0.54, 2],
        [0.64, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.28, 0, 0, -44],
        [0.54, 0, 0, -36],
        [0.66, 0, 0, 34],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.28, -0.5, 0, -9],
        [0.54, -0.3, 0, -7],
        [0.66, 0.5, 0, 3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ClockArrowRight as ClockArrowRightIcon };
