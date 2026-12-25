"use client";
// Generated from icons/motion/pilcrow-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PilcrowLeft as PilcrowLeftStatic } from "@/registry/default/components/icons/pilcrow-left";

export const PilcrowLeft = /* @__PURE__ */ createAnimatedIcon(PilcrowLeftStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [15, 14],
      run: [
        [0],
        [0.16, 0, 0, 0, 1, 0.84],
        [0.34, 0, -2.4, 7],
        [0.5, 0, -2.2, -3],
        [0.64, 0, 0, 0, 1, 0.86],
        [0.8, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [3, 4],
      origin: [20, 18],
      run: [
        [0],
        [0.16, 1.2],
        [0.32, 0, -0.6, 8],
        [0.5, -1.4, -1.8],
        [0.64, -1, 0.7],
        [0.8, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { PilcrowLeft as PilcrowLeftIcon };
