"use client";
// Generated from icons/motion/badge-indian-rupee.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeIndianRupee as BadgeIndianRupeeStatic } from "@/registry/default/components/icons/badge-indian-rupee";

export const BadgeIndianRupee = /* @__PURE__ */ createAnimatedIcon(BadgeIndianRupeeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 12],
        [0.28, 0, 0, -4, 0.95, 1.04],
        [0.42, 0, 0, 15],
        [0.56, 0, 0, -6, 1.03, 0.95],
        [0.74, 0, 0, 16, 1.04, 0.9],
        [0.89, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.28, 0, 0, 0, 0.9, 1.03],
        [0.42, 0, 0, 0, 0.95],
        [0.56, 0, 0, 0, 1.03, 0.9],
        [0.74, 0, 0, 0, 0.98, 0.8],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BadgeIndianRupee as BadgeIndianRupeeIcon };
