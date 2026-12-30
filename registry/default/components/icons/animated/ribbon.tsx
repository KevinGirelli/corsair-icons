"use client";
// Generated from icons/motion/ribbon.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ribbon as RibbonStatic } from "@/registry/default/components/icons/ribbon";

export const Ribbon = /* @__PURE__ */ createAnimatedIcon(RibbonStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: [12, 11.2],
      run: [
        [0],
        [0.16, 0, 0, -6],
        [0.31, 0, 0, 5],
        [0.47, 0, 0, -8, 1.02],
        [0.62, 0, 0, 7, 1.02],
        [0.8, 0, 0, 0, 0.96, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.16, 0, -0.4],
        [0.31, 0, 0.3],
        [0.47, 0, -0.6],
        [0.62, 0, 0.2],
        [0.8, 0, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Ribbon as RibbonIcon };
