"use client";
// Generated from icons/motion/axe.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Axe as AxeStatic } from "@/registry/default/components/icons/axe";

export const Axe = /* @__PURE__ */ createAnimatedIcon(AxeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [4.5, 19.5],
      run: [
        [0],
        [0.15, 0, 0, -15],
        [0.27, 0, 0, 9],
        [0.37, 0, 0, 5.5],
        [0.46, 0, 0, 9],
        [0.56, 0, 0, 6],
        [0.71, 0, 0, -13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [4, 21],
      run: [
        [0],
        [0.15, 0, -0.3],
        [0.27, 0, 0.9],
        [0.46, 0, 0.8],
        [0.56, 0, 1],
        [0.71, -0.8, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Axe as AxeIcon };
