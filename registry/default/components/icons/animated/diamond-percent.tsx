"use client";
// Generated from icons/motion/diamond-percent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DiamondPercent as DiamondPercentStatic } from "@/registry/default/components/icons/diamond-percent";

export const DiamondPercent = /* @__PURE__ */ createAnimatedIcon(DiamondPercentStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21.5],
      run: [
        [0],
        [0.12, 0, 0, 5],
        [0.25, 0, 0, -6],
        [0.38, 0, 0, 7],
        [0.51, 0, 0, -8],
        [0.7, 0, 0, 10, 0.95],
        [0.87, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [12, 21.5],
      run: [
        [0],
        [0.12, 0, 0, 5, 0.97],
        [0.25, 0, 0, -6],
        [0.38, 0, 0, 7, 0.97],
        [0.51, 0, 0, -8],
        [0.7, 0, 0, 10, 0.9],
        [0.87, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { DiamondPercent as DiamondPercentIcon };
