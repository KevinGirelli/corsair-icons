"use client";
// Generated from icons/motion/square-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareCheck as SquareCheckStatic } from "@/registry/default/components/icons/square-check";

export const SquareCheck = /* @__PURE__ */ createAnimatedIcon(SquareCheckStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [10.5, 14.5],
      run: [
        [0],
        [0.24, 0, 0, -34],
        [0.44, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [10.5, 14.5],
      run: [
        [0],
        [0.24, 0, 0, 34],
        [0.44, 0, 0, -12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.32],
        [0.48, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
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
      { d: "M16 9 10.5 14.5", opacity: "0" },
    ],
    [
      "path",
      { d: "M10.5 14.5 8 12", opacity: "0" },
    ],
  ],
});
export { SquareCheck as SquareCheckIcon };
