"use client";
// Generated from icons/motion/circle-dashed-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleDashedCheck as CircleDashedCheckStatic } from "@/registry/default/components/icons/circle-dashed-check";

export const CircleDashedCheck = /* @__PURE__ */ createAnimatedIcon(CircleDashedCheckStatic, {
  duration: 700,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4, 5, 6, 7, 8],
      origin: [12, 12],
      run: [
        [0, 0, 0, -180],
        [0.5, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [10],
      origin: [8, 12],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.44, 0, 0, 0, 0.15, 0.15, 0],
        [0.46, 0, 0, 0, 0.2],
        [0.52],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [9],
      origin: [10.5, 14.5],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.51, 0, 0, 0, 0.15, 0.15, 0],
        [0.53, 0, 0, 0, 0.2],
        [0.66, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M16 9 10.5 14.5", opacity: "0" },
    ],
    [
      "path",
      { d: "M10.5 14.5 8 12", opacity: "0" },
    ],
  ],
});
export { CircleDashedCheck as CircleDashedCheckIcon };
