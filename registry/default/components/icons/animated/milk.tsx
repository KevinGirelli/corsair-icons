"use client";
// Generated from icons/motion/milk.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Milk as MilkStatic } from "@/registry/default/components/icons/milk";

export const Milk = /* @__PURE__ */ createAnimatedIcon(MilkStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      origin: [16, 21],
      run: [
        [0],
        [0.12, 0.6, 0, 1.5],
        [0.23, 0.6, 0, -1],
        [0.35, 1.1, 0, 3],
        [0.47, 1.1, 0, -1],
        [0.6, 0.8],
        [0.75, 0.9, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 15],
      run: [
        [0],
        [0.12, 0, 0, -4],
        [0.23, 0, 0, 3],
        [0.35, 0, 0, -6],
        [0.47, 0, 0, 4],
        [0.6, 0, 0, 0, 1, 0.85],
        [0.75, 0, 0, -7, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 2],
      run: [
        [0],
        [0.47],
        [0.6, 0, 0, 0, 0.92, 1],
        [0.75, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Milk as MilkIcon };
