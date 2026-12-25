"use client";
// Generated from icons/motion/square-pilcrow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquarePilcrow as SquarePilcrowStatic } from "@/registry/default/components/icons/square-pilcrow";

export const SquarePilcrow = /* @__PURE__ */ createAnimatedIcon(SquarePilcrowStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [13, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 0.95],
        [0.28, 0, 0, 0, 1, 1.17],
        [0.4, 0, 0, 0, 1, 1.1],
        [0.52, 0, 0, 0, 1, 0.82],
        [0.64, 0, 0, 0, 1, 0.86],
        [0.8, 0, 0, 0, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24],
        [0.38, 0, -1.8],
        [0.52, 0, 0.9],
        [0.66],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
  ],
});
export { SquarePilcrow as SquarePilcrowIcon };
