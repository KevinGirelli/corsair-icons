"use client";
// Generated from icons/motion/merge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Merge as MergeStatic } from "@/registry/default/components/icons/merge";

export const Merge = /* @__PURE__ */ createAnimatedIcon(MergeStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [15, 17],
      run: [
        [0],
        [0.18, 0.9, 0.9],
        [0.4, -2.2, -2.2],
        [0.52, -2.2, -2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [4, 22],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 0.96],
        [0.36, 0, 0, 0, 1, 0.96],
        [0.56, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.18, 0, 0.8],
        [0.36, 0, 0.8],
        [0.56, 0, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Merge as MergeIcon };
