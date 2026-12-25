"use client";
// Generated from icons/motion/case-sensitive.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CaseSensitive as CaseSensitiveStatic } from "@/registry/default/components/icons/case-sensitive";

export const CaseSensitive = /* @__PURE__ */ createAnimatedIcon(CaseSensitiveStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [6.5, 16],
      run: [
        [0],
        [0.16, 0, -0.7, -9],
        [0.36, 0, -0.7, 9],
        [0.56, 0, -0.6, -7],
        [0.74, 0, -0.3, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [1, 3],
      origin: [18.5, 16],
      run: [
        [0],
        [0.08],
        [0.2, 0, -2, -7],
        [0.32],
        [0.44, 0, -2, 7],
        [0.56],
        [0.68, 0, -1.5, -5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { CaseSensitive as CaseSensitiveIcon };
