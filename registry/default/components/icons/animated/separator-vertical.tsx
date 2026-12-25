"use client";
// Generated from icons/motion/separator-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SeparatorVertical as SeparatorVerticalStatic } from "@/registry/default/components/icons/separator-vertical";

export const SeparatorVertical = /* @__PURE__ */ createAnimatedIcon(SeparatorVerticalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, 3],
        [0.46, -2.6],
        [0.68, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2, 2.8],
        [0.5, -1.7],
        [0.72, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.26, 1.8],
        [0.46, -2.8],
        [0.7, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { SeparatorVertical as SeparatorVerticalIcon };
