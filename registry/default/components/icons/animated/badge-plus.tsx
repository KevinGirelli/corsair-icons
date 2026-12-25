"use client";
// Generated from icons/motion/badge-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgePlus as BadgePlusStatic } from "@/registry/default/components/icons/badge-plus";

export const BadgePlus = /* @__PURE__ */ createAnimatedIcon(BadgePlusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 42],
        [0.22, 0, 0, 36],
        [0.36, 0, 0, 86],
        [0.44, 0, 0, 80],
        [0.62, 0, 0, -24],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -7],
        [0.22, 0, 0, -5],
        [0.36, 0, 0, -15],
        [0.44, 0, 0, -13],
        [0.58, 0, 0, 12],
        [0.74, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { BadgePlus as BadgePlusIcon };
