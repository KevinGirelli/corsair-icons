"use client";
// Generated from icons/motion/trees.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Trees as TreesStatic } from "@/registry/default/components/icons/trees";

export const Trees = /* @__PURE__ */ createAnimatedIcon(TreesStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [7, 16],
      run: [
        [0],
        [0.13, 0, 0, 4.5],
        [0.26, 0, 0, 3],
        [0.42, 0, 0, 6],
        [0.55, 0, 0, 5],
        [0.71, 0, 0, -6],
        [0.86, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3],
      origin: [13, 19],
      run: [
        [0],
        [0.13, 0, 0, 1],
        [0.26, 0, 0, 5, 1, 1.02],
        [0.42, 0, 0, 3],
        [0.55, 0, 0, 7, 1, 1.03],
        [0.71, 0, 0, -1],
        [0.86, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Trees as TreesIcon };
