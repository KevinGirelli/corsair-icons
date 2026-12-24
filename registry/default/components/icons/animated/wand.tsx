"use client";
// Generated from icons/motion/wand.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Wand as WandStatic } from "@/registry/default/components/icons/wand";

export const Wand = /* @__PURE__ */ createAnimatedIcon(WandStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [7],
      origin: [3, 21],
      run: [
        [0],
        [0.24, -1.2, 1.2, -6],
        [0.42, 0.5, -0.5, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1, 2, 3, 4, 6, 8],
      origin: [15, 9],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.8, 0.8, 0],
        [0.42, 0, 0, 0, 0.68, 0.68, 0],
        [0.62, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [5],
      origin: [15, 9],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.7],
        [0.38, 0, 0, 0, 0.7],
        [0.54, 0, 0, 0, 1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Wand as WandIcon };
