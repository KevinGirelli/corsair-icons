"use client";
// Generated from icons/motion/lens-concave.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LensConcave as LensConcaveStatic } from "@/registry/default/components/icons/lens-concave";

export const LensConcave = /* @__PURE__ */ createAnimatedIcon(LensConcaveStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.86, 1.02],
        [0.31, 0, 0, 0, 1.1, 0.91],
        [0.47, 0, 0, 0, 0.83, 1],
        [0.62, 0, 0, 0, 0.86, 1.02],
        [0.8, 0, 0, 0, 1.12, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, -0.4],
        [0.31, 0, 0.3],
        [0.47, 0, -1],
        [0.62, 0, 0, 2],
        [0.8, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { LensConcave as LensConcaveIcon };
