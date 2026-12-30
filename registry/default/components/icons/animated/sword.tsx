"use client";
// Generated from icons/motion/sword.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sword as SwordStatic } from "@/registry/default/components/icons/sword";

export const Sword = /* @__PURE__ */ createAnimatedIcon(SwordStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [3, 21],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.05],
        [0.23, 0, 0, 0, 0.98],
        [0.38, 0, 0, 1.5, 1.07],
        [0.51, 0, 0, -1, 0.97],
        [0.73, 0, 0, -9, 0.86],
        [0.88, 0, 0, 2, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0.4, -0.4],
        [0.23, -0.4, 0.4],
        [0.38, 0.5, -0.5],
        [0.51, -0.6, 0.6],
        [0.73, 1.7, -1.7],
        [0.88, -0.2, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Sword as SwordIcon };
