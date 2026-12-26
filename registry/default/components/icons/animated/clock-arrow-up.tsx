"use client";
// Generated from icons/motion/clock-arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClockArrowUp as ClockArrowUpStatic } from "@/registry/default/components/icons/clock-arrow-up";

export const ClockArrowUp = /* @__PURE__ */ createAnimatedIcon(ClockArrowUpStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [18, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.01, 1.05],
        [0.24, 0, 0, 0, 1.02, 1.1],
        [0.36, 0, 0, 0, 1.01, 1.11],
        [0.52, 0, 0, 0, 1.01, 1.11],
        [0.64, 0, 0, 0, 1.1, 0.82],
        [0.76, 0, 0, 0, 1.08, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.3],
        [0.42, 0, -0.4, -7],
        [0.56, 0, -0.4, -7],
        [0.66, 0, 0.6, 1],
        [0.76, 0, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ClockArrowUp as ClockArrowUpIcon };
