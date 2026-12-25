"use client";
// Generated from icons/motion/case-lower.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CaseLower as CaseLowerStatic } from "@/registry/default/components/icons/case-lower";

export const CaseLower = /* @__PURE__ */ createAnimatedIcon(CaseLowerStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [10, 12.5],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.84],
        [0.24, 0, 0, 0, 1.2],
        [0.38, 0, 0, 0, 0.96],
        [0.6, 0, 0, 0, 0.9],
        [0.74, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12, 0, 0.5],
        [0.26, 0, -1.2],
        [0.4],
        [0.6],
        [0.74, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [14, 12.5],
      run: [
        [0],
        [0.24],
        [0.33, 0, 0, 0, 0.84],
        [0.47, 0, 0, 0, 1.2],
        [0.6, 0, 0, 0, 0.9],
        [0.74, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.24],
        [0.34, 0, 0.5],
        [0.48, 0, -1.2],
        [0.6],
        [0.74, 0, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { CaseLower as CaseLowerIcon };
