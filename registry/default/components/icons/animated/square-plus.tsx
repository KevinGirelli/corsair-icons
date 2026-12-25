"use client";
// Generated from icons/motion/square-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquarePlus as SquarePlusStatic } from "@/registry/default/components/icons/square-plus";

export const SquarePlus = /* @__PURE__ */ createAnimatedIcon(SquarePlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -12],
        [0.34, 0, 0, 90],
        [0.6, 0, 0, 90],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.3],
        [0.4, 0, 0, 0, 1.2, 1],
        [0.6, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.32],
        [0.46, 0, 0, 0, 1, 1.1],
        [0.6, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SquarePlus as SquarePlusIcon };
