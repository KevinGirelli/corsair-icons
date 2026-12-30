"use client";
// Generated from icons/motion/stone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Stone as StoneStatic } from "@/registry/default/components/icons/stone";

export const Stone = /* @__PURE__ */ createAnimatedIcon(StoneStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.24],
        [0.4, 0, 0, 2],
        [0.52],
        [0.68],
        [0.83, 0, 0, 10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.02, 0.95],
        [0.24],
        [0.4, 0, 0, 0, 1.01, 0.97],
        [0.52],
        [0.68, 0, 0, 0, 1.04, 0.91],
        [0.83, 0.6, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Stone as StoneIcon };
