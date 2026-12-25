"use client";
// Generated from icons/motion/circle-check-big.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleCheckBig as CircleCheckBigStatic } from "@/registry/default/components/icons/circle-check-big";

export const CircleCheckBig = /* @__PURE__ */ createAnimatedIcon(CircleCheckBigStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.07],
        [0.28, 0, 0, -75],
        [0.5, 0, 0, 7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [9, 11],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.4, 0, 0, 0, 0.15, 0.15, 0],
        [0.42, 0, 0, 0, 0.2],
        [0.48],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [12, 14],
      run: [
        [0],
        [0.06, 0, 0, 0, 1, 1, 0],
        [0.47, 0, 0, 0, 0.15, 0.15, 0],
        [0.49, 0, 0, 0, 0.2],
        [0.64, 0, 0, 0, 1.09],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M22 4 12 14", opacity: "0" },
    ],
    [
      "path",
      { d: "m12 14-3-3", opacity: "0" },
    ],
  ],
});
export { CircleCheckBig as CircleCheckBigIcon };
