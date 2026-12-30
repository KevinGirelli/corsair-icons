"use client";
// Generated from icons/motion/badge-percent.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgePercent as BadgePercentStatic } from "@/registry/default/components/icons/badge-percent";

export const BadgePercent = /* @__PURE__ */ createAnimatedIcon(BadgePercentStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, -0.5, -0.5],
        [0.28, 0.5, 0.5],
        [0.42, -0.6, -0.6],
        [0.56, 0.6, 0.6],
        [0.75, 0, 0, 0, 1.12],
        [0.9, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [9, 9],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.75],
        [0.28, 0, 0, 0, 1.06],
        [0.42, 0, 0, 0, 0.7],
        [0.56, 0, 0, 0, 1.06],
        [0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [15, 15],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.06],
        [0.28, 0, 0, 0, 0.75],
        [0.42, 0, 0, 0, 1.06],
        [0.56, 0, 0, 0, 0.7],
        [0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.28, 0, 0, 5],
        [0.42, 0, 0, -8],
        [0.56, 0, 0, 8],
        [0.75, 0, 0, 0, 1.03],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BadgePercent as BadgePercentIcon };
