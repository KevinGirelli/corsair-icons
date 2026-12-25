"use client";
// Generated from icons/motion/check-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CheckCheck as CheckCheckStatic } from "@/registry/default/components/icons/check-check";

export const CheckCheck = /* @__PURE__ */ createAnimatedIcon(CheckCheckStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [2, 12],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.12, 0, 0, 0, 0.15, 0.15, 0],
        [0.14, 0, 0, 0, 0.2],
        [0.22],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [7, 17],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.21, 0, 0, 0, 0.15, 0.15, 0],
        [0.23, 0, 0, 0, 0.2],
        [0.4, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [13, 16],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.44, 0, 0, 0, 0.15, 0.15, 0],
        [0.46, 0, 0, 0, 0.2],
        [0.62, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M18 6 7 17", opacity: "0" },
    ],
    [
      "path",
      { d: "m7 17-5-5", opacity: "0" },
    ],
  ],
});
export { CheckCheck as CheckCheckIcon };
