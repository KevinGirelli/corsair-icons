"use client";
// Generated from icons/motion/computer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Computer as ComputerStatic } from "@/registry/default/components/icons/computer";

export const Computer = /* @__PURE__ */ createAnimatedIcon(ComputerStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [4, 2],
      origin: [12, 14],
      run: [
        [0],
        [0.12, 0, -1.2, 5],
        [0.22],
        [0.34, 0, -1.4, -6],
        [0.44],
        [0.58, 0, -1.8, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3, 0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.1, 1],
        [0.2, -1],
        [0.3, 1],
        [0.4, -1],
        [0.52, 1, 0, 0, 1.03, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Computer as ComputerIcon };
