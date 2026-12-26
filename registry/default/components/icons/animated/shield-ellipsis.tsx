"use client";
// Generated from icons/motion/shield-ellipsis.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldEllipsis as ShieldEllipsisStatic } from "@/registry/default/components/icons/shield-ellipsis";

export const ShieldEllipsis = /* @__PURE__ */ createAnimatedIcon(ShieldEllipsisStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [8, 12],
      run: [
        [0],
        [0.09, 0, 0, 0, 1.4],
        [0.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.18],
        [0.27, 0, 0, 0, 1.4],
        [0.36],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [16, 12],
      run: [
        [0],
        [0.36],
        [0.44, 0, 0, 0, 1.55, 1],
        [0.6, 0, 0, 0, 1.55, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.56],
        [0.68, 0, -1.4, 0, 0.96, 1.05],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { ShieldEllipsis as ShieldEllipsisIcon };
