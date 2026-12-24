"use client";
// Generated from icons/motion/check-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CheckLine as CheckLineStatic } from "@/registry/default/components/icons/check-line";

export const CheckLine = /* @__PURE__ */ createAnimatedIcon(CheckLineStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [9, 15],
      run: [
        [0],
        [0.24, 0, -1.7, -6],
        [0.42, 0, 1.2, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 19],
      run: [
        [0],
        [0.34],
        [0.48, 0, 1.3, 0, 0.9, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CheckLine as CheckLineIcon };
