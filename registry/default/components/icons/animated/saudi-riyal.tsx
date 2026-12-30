"use client";
// Generated from icons/motion/saudi-riyal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SaudiRiyal as SaudiRiyalStatic } from "@/registry/default/components/icons/saudi-riyal";

export const SaudiRiyal = /* @__PURE__ */ createAnimatedIcon(SaudiRiyalStatic, {
  duration: 775,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2325,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 21],
      run: [
        [0],
        [0.15, 0, 0, -7],
        [0.3, 0, 0, 1],
        [0.45, 0, 0, -10],
        [0.58, 0, 0, 1],
        [0.73, 0, 0, 5],
        [0.87, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [12, 21],
      run: [
        [0],
        [0.15, 0, 0, -3],
        [0.3, 0, 0, 1],
        [0.45, 0, 0, -5],
        [0.58, 0, 0, 1],
        [0.73, 0, 0, 8],
        [0.87, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.45, 0, -0.6],
        [0.58],
        [0.66, 1],
        [0.74, -1],
        [0.82, 0.9],
        [0.91, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { SaudiRiyal as SaudiRiyalIcon };
