"use client";
// Generated from icons/motion/grip-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GripHorizontal as GripHorizontalStatic } from "@/registry/default/components/icons/grip-horizontal";

export const GripHorizontal = /* @__PURE__ */ createAnimatedIcon(GripHorizontalStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 5],
      run: [
        [0],
        [0.2, 2.8],
        [0.62, 2.8],
        [0.8, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0, 3],
      run: [
        [0],
        [0.2, 1.4, -2.4],
        [0.4, 2.8],
        [0.5, 2.8],
        [0.64, 1.4, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [1, 4],
      run: [
        [0],
        [0.18],
        [0.38, 2.8],
        [0.52, 2.8],
        [0.68],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { GripHorizontal as GripHorizontalIcon };
