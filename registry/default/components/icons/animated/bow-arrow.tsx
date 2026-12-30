"use client";
// Generated from icons/motion/bow-arrow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BowArrow as BowArrowStatic } from "@/registry/default/components/icons/bow-arrow";

export const BowArrow = /* @__PURE__ */ createAnimatedIcon(BowArrowStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 3, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.15, -0.8, 0.8],
        [0.25, -0.6, 0.6],
        [0.4, -1.3, 1.3],
        [0.51, -1.1, 1.1],
        [0.67, 1, -1],
        [0.84, -0.1, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.15, -0.4, 0.4],
        [0.25, -0.3, 0.3],
        [0.4, -0.8, 0.8],
        [0.51, -0.6, 0.6],
        [0.67, 0.5, -0.5],
        [0.84, -0.2, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -2],
        [0.25, 0, 0, -1],
        [0.4, 0, 0, -3],
        [0.51, 0, 0, -1.5],
        [0.67, 0, 0, 6.5],
        [0.84, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BowArrow as BowArrowIcon };
