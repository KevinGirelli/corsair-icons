"use client";
// Generated from icons/motion/diamond-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DiamondPlus as DiamondPlusStatic } from "@/registry/default/components/icons/diamond-plus";

export const DiamondPlus = /* @__PURE__ */ createAnimatedIcon(DiamondPlusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [11.995, 12.005],
      run: [
        [0, 0, 0, -90],
        [0.18, 0, 0.8, -102],
        [0.52, 0, -0.6, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12, 12],
      run: [
        [0, 0, 0, 90],
        [0.2, 0, 1.2, 102],
        [0.6, 0, 0, -10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { DiamondPlus as DiamondPlusIcon };
