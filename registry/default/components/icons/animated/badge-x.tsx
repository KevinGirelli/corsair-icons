"use client";
// Generated from icons/motion/badge-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgeX as BadgeXStatic } from "@/registry/default/components/icons/badge-x";

export const BadgeX = /* @__PURE__ */ createAnimatedIcon(BadgeXStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, 16],
        [0.36, 0, 0, -14],
        [0.54, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, -9],
        [0.38, 0, 0, 8],
        [0.56, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { BadgeX as BadgeXIcon };
