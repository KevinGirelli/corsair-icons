"use client";
// Generated from icons/motion/badge-info.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeInfo as BadgeInfoStatic } from "@/registry/default/components/icons/badge-info";

export const BadgeInfo = /* @__PURE__ */ createAnimatedIcon(BadgeInfoStatic, {
  duration: 700,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0, 0, 0, -45],
        [0.18, 0, 0, -53],
        [0.46, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.18],
        [0.3672, 0, 0, 0, 1, 0.72],
        [0.5076, 0, -0.8, 0, 1, 1.14],
        [0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 9],
      run: [
        [0],
        [0.18],
        [0.3768, 0, 0.8],
        [0.5408, 0, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BadgeInfo as BadgeInfoIcon };
