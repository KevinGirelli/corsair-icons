"use client";
// Generated from icons/motion/paper-bag.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PaperBag as PaperBagStatic } from "@/registry/default/components/icons/paper-bag";

export const PaperBag = /* @__PURE__ */ createAnimatedIcon(PaperBagStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.02, 1.05],
        [0.26, 0, 0, 0, 1.04, 0.92],
        [0.39, 0, 0, 0, 1.01, 1.06],
        [0.52, 0, 0, 0, 1.05, 0.89],
        [0.72, 0, 0, 9, 0.96, 0.98],
        [0.87, 0, 0, -2, 1.02, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.26, 0, 0, -3],
        [0.52, 0, 0, 3],
        [0.72, 0, -1.2],
        [0.87, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { PaperBag as PaperBagIcon };
