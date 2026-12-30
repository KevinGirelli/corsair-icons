"use client";
// Generated from icons/motion/cup-soda.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CupSoda as CupSodaStatic } from "@/registry/default/components/icons/cup-soda";

export const CupSoda = /* @__PURE__ */ createAnimatedIcon(CupSodaStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 8],
      run: [
        [0],
        [0.11, 0, 0, 8],
        [0.22, 0, 0, -3],
        [0.34, 0, 0, 11],
        [0.45, 0, 0, -4],
        [0.57, 0, 0, 6],
        [0.72, 0, 0, -10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 15],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 0.85],
        [0.22, 0, 0, 0, 1, 1.08],
        [0.34, 0, 0, 0, 1, 0.8],
        [0.45, 0, 0, 0, 1, 1.1],
        [0.57, 0, 0, 0, 1, 0.8],
        [0.72, 0, 0, 0, 1, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, -1.5],
        [0.22],
        [0.34, 0, 0, -2.5],
        [0.45],
        [0.57, 0, 0, 0, 1.03, 0.95],
        [0.72, 0, -1.1, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CupSoda as CupSodaIcon };
