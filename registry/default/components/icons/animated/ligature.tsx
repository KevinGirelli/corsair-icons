"use client";
// Generated from icons/motion/ligature.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ligature as LigatureStatic } from "@/registry/default/components/icons/ligature";

export const Ligature = /* @__PURE__ */ createAnimatedIcon(LigatureStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2, 4],
      origin: [8, 20],
      run: [
        [0],
        [0.14, 0, 0, -4],
        [0.36, 0, 0, 6.5],
        [0.5, 0, 0, 6.5],
        [0.58, 0, 0, 8],
        [0.76, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [16, 20],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 0.9],
        [0.4, 0, 0, 0, 1, 1.15],
        [0.58, 0, 0, 0, 1, 1.15],
        [0.76, 0, 0, 0, 1, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      origin: [10, 20],
      run: [
        [0],
        [0.3],
        [0.42, 0.4, 0, 0, 0.7, 1],
        [0.6, 0.4, 0, 0, 0.7, 1],
        [0.78, 0, 0, 0, 1.05, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Ligature as LigatureIcon };
