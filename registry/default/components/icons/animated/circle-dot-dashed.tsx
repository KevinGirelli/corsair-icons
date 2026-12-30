"use client";
// Generated from icons/motion/circle-dot-dashed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleDotDashed as CircleDotDashedStatic } from "@/registry/default/components/icons/circle-dot-dashed";

export const CircleDotDashed = /* @__PURE__ */ createAnimatedIcon(CircleDotDashedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -18],
        [0.3, 0, 0, -24],
        [0.46, 0, 0, -52],
        [0.6, 0, 0, -58],
        [0.78, 0, 0, 8],
        [0.91, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [8],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 0, 1.4],
        [0.3, 0, 0, 0, 0.8],
        [0.46, 0, 0, 0, 1.6],
        [0.6, 0, 0, 0, 0.7],
        [0.78, 0, 0, 0, 1.8],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.3, 0, 0.6],
        [0.46],
        [0.6, 0, 0.8],
        [0.78, 0, -1.2, 0, 1.05],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { CircleDotDashed as CircleDotDashedIcon };
