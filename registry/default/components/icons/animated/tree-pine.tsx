"use client";
// Generated from icons/motion/tree-pine.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TreePine as TreePineStatic } from "@/registry/default/components/icons/tree-pine";

export const TreePine = /* @__PURE__ */ createAnimatedIcon(TreePineStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.13, 0, 0, -3.5],
        [0.24, 0, 0, -2],
        [0.4, 0, 0, -6],
        [0.51, 0, 0, -5],
        [0.68, 0, 0, 2, 1, 1.05],
        [0.84, 0, 0, 0, 1.04, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, -2],
        [0.24, 0, 0, -1],
        [0.4, 0, 0, -6],
        [0.51, 0, 0, -5],
        [0.68, 0, -0.4, 1],
        [0.84, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { TreePine as TreePineIcon };
