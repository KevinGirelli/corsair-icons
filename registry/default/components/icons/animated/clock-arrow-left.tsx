"use client";
// Generated from icons/motion/clock-arrow-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClockArrowLeft as ClockArrowLeftStatic } from "@/registry/default/components/icons/clock-arrow-left";

export const ClockArrowLeft = /* @__PURE__ */ createAnimatedIcon(ClockArrowLeftStatic, {
  duration: 1200,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      run: [
        [0],
        [0.12, 0.6],
        [0.24, -0.9, -0.6],
        [0.36, -0.9, -0.6],
        [0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.26, 0, 0, -30],
        [0.36, 0, 0, -30],
        [0.5, -0.8, 0.8, -38],
        [0.62, -0.8, 0.3, -38],
        [0.74, -0.8, 0.8, -38],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.36],
        [0.5, 0, 0, -6, 1.04, 0.92],
        [0.62, 0, 0, -6, 1.01, 0.97],
        [0.74, 0, 0, -6, 1.04, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
  ],
});
export { ClockArrowLeft as ClockArrowLeftIcon };
