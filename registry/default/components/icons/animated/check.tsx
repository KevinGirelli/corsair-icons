"use client";
// Generated from icons/motion/check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Check as CheckStatic } from "@/registry/default/components/icons/check";

export const Check = /* @__PURE__ */ createAnimatedIcon(CheckStatic, {
  duration: 550,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1650,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [4, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0],
        [0.2, 0, 0, 0, 0.15, 0.15, 0],
        [0.22, 0, 0, 0, 0.2],
        [0.34],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1],
      origin: [9, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.15, 0.15, 0],
        [0.34, 0, 0, 0, 0.2],
        [0.56, 0, 0, 0, 1.14],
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
      { d: "M20 6 9 17", opacity: "0" },
    ],
    [
      "path",
      { d: "m9 17-5-5", opacity: "0" },
    ],
  ],
});
export { Check as CheckIcon };
