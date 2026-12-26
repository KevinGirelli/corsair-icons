"use client";
// Generated from icons/motion/clock-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClockCheck as ClockCheckStatic } from "@/registry/default/components/icons/clock-check";

export const ClockCheck = /* @__PURE__ */ createAnimatedIcon(ClockCheckStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 22],
        [0.2, 0, 0, 46],
        [0.3, 0, 0, 70],
        [0.4, -0.3, 0, 92],
        [0.46, -1, -0.5, 86],
        [0.7, -0.5, -0.3, 82],
        [1],
      ],
      easing: ["linear", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [18, 21],
      run: [
        [0],
        [0.18, 1.2, 1.2],
        [0.3, 1.4, 1.3],
        [0.4, -0.9, -0.6],
        [0.56, -0.2, -0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.38],
        [0.47, -1.1, -0.7],
        [0.6, 0.3, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ClockCheck as ClockCheckIcon };
