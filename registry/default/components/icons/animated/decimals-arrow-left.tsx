"use client";
// Generated from icons/motion/decimals-arrow-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DecimalsArrowLeft as DecimalsArrowLeftStatic } from "@/registry/default/components/icons/decimals-arrow-left";

export const DecimalsArrowLeft = /* @__PURE__ */ createAnimatedIcon(DecimalsArrowLeftStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [4.75, 11],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.08, 1.12],
        [0.26, 0, 0, 0, 1.02, 1.04],
        [0.4, 0, 0, 0, 1.14, 1.18],
        [0.52, 0, 0, 0, 1.14, 1.18],
        [0.68, 0, 0, 0, 0.9, 0.78],
        [0.76, 0, 0, 0, 0.9, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12],
        [0.44, -2.5],
        [0.72, -2.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { DecimalsArrowLeft as DecimalsArrowLeftIcon };
