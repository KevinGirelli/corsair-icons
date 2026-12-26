"use client";
// Generated from icons/motion/shield-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldX as ShieldXStatic } from "@/registry/default/components/icons/shield-x";

export const ShieldX = /* @__PURE__ */ createAnimatedIcon(ShieldXStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 1.6, 0, 8],
        [0.24, -1.2, 0, -8],
        [0.38, 1, 0, 7],
        [0.52, 0, 1, -6],
        [0.64, 0, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 30],
        [0.28, 0, 0, -30],
        [0.42, 0, 0, 24],
        [0.54, 0, 0, -18],
        [0.64],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { ShieldX as ShieldXIcon };
