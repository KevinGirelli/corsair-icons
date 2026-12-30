"use client";
// Generated from icons/motion/diamond.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Diamond as DiamondStatic } from "@/registry/default/components/icons/diamond";

export const Diamond = /* @__PURE__ */ createAnimatedIcon(DiamondStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.85, 1],
        [0.28, 0, 0, 0, 1.02, 0.99],
        [0.43, 0, 0, 0, 0.8, 0.96],
        [0.58, 0, 0, 0, 0.84, 0.99],
        [0.77, 0, 0, 0, 1.1],
        [0.9, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.28, 0, 0.3],
        [0.43, 0, 0, -3],
        [0.58, 0, 0, -4],
        [0.77, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Diamond as DiamondIcon };
