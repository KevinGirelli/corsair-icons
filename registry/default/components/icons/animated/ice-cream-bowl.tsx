"use client";
// Generated from icons/motion/ice-cream-bowl.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { IceCreamBowl as IceCreamBowlStatic } from "@/registry/default/components/icons/ice-cream-bowl";

export const IceCreamBowl = /* @__PURE__ */ createAnimatedIcon(IceCreamBowlStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 6.5],
      run: [
        [0],
        [0.12, 0.3, 0, 5],
        [0.23, 0, 0, -2],
        [0.35, -0.4, 0, -7],
        [0.46, 0, 0, 2],
        [0.58, 0, 0.3, 0, 1, 0.92],
        [0.75, 0, -0.8, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [15.5, 11],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.96],
        [0.23, 0, 0, 0, 1, 1.02],
        [0.46, 0, 0, 0, 1, 0.95],
        [0.58, 0, 0, 0, 1, 0.92],
        [0.75, 0, 0, 0, 1, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.23, 0, 0, -1],
        [0.35, 0, 0, -4],
        [0.46, 0, 0, 1],
        [0.58, 0, 0.3],
        [0.75, 0, -1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { IceCreamBowl as IceCreamBowlIcon };
