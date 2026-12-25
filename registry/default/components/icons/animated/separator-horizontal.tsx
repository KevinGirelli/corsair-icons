"use client";
// Generated from icons/motion/separator-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SeparatorHorizontal as SeparatorHorizontalStatic } from "@/registry/default/components/icons/separator-horizontal";

export const SeparatorHorizontal = /* @__PURE__ */ createAnimatedIcon(SeparatorHorizontalStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.35, 1],
        [0.3, 0, 0, 0, 0.35, 1],
        [0.54, 0, 0, 0, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16, 0, 0.4],
        [0.36, 0, -2.8],
        [0.5, 0, -2.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.16, 0, -0.4],
        [0.36, 0, 2.8],
        [0.5, 0, 2.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
  ],
});
export { SeparatorHorizontal as SeparatorHorizontalIcon };
