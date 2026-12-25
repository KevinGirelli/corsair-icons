"use client";
// Generated from icons/motion/gap-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GapHorizontal as GapHorizontalStatic } from "@/registry/default/components/icons/gap-horizontal";

export const GapHorizontal = /* @__PURE__ */ createAnimatedIcon(GapHorizontalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      run: [
        [0, 0, -6],
        [0.12, 0, -6],
        [0.5, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0, 0, 18],
        [0.12, 0, 18],
        [0.24, 0, 20, 0, 1, 1, 0],
        [0.28, 0, -3, 0, 1, 1, 0],
        [0.5, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.2, 2.4],
        [0.46, 2.4],
        [0.66, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.2, -2.4],
        [0.46, -2.4],
        [0.66, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { GapHorizontal as GapHorizontalIcon };
