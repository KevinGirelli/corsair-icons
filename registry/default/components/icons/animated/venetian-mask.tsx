"use client";
// Generated from icons/motion/venetian-mask.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VenetianMask as VenetianMaskStatic } from "@/registry/default/components/icons/venetian-mask";

export const VenetianMask = /* @__PURE__ */ createAnimatedIcon(VenetianMaskStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0.8, 0, 7],
        [0.24, 0.8, 0, 7],
        [0.4, -0.8, 0, -7],
        [0.51, -0.8, 0, -7],
        [0.68, 0, 1.8, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [7.7, 11.7],
      run: [
        [0],
        [0.13, 0.869, -0.522, 7],
        [0.24, 0.869, -0.522, 7],
        [0.4, -0.805, 0.526, -7],
        [0.51, -0.805, 0.526, -37, 1, 0.85],
        [0.68, 0.215, 2.195, -14, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [16.3, 11.7],
      run: [
        [0],
        [0.13, 0.805, 0.526, 7],
        [0.24, 0.805, 0.526, 37, 1, 0.85],
        [0.4, -0.869, -0.522, -7],
        [0.51, -0.869, -0.522, -7],
        [0.68, -0.215, 2.195, 14, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { VenetianMask as VenetianMaskIcon };
