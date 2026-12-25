"use client";
// Generated from icons/motion/square-dashed-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDashedText as SquareDashedTextStatic } from "@/registry/default/components/icons/square-dashed-text";

export const SquareDashedText = /* @__PURE__ */ createAnimatedIcon(SquareDashedTextStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [10, 11, 12],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, -1.4],
        [0.32, 1, -1.4, 4],
        [0.52, -1, -1.4, -4],
        [0.64, 0, -1.7],
        [0.76, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 14],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.05],
        [0.6, 0, 0, 0, 1.05],
        [0.7],
        [0.8, 0, 1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { SquareDashedText as SquareDashedTextIcon };
