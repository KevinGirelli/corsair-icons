"use client";
// Generated from icons/motion/tree-palm.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TreePalm as TreePalmStatic } from "@/registry/default/components/icons/tree-palm";

export const TreePalm = /* @__PURE__ */ createAnimatedIcon(TreePalmStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [13, 8],
      run: [
        [0],
        [0.14, 0, 0, 5],
        [0.29, 0, 0, 1],
        [0.44, 0, 0, 10],
        [0.58, 0, 0, 4],
        [0.73, 0, 0, -8],
        [0.88, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.29, 0, 0, 1],
        [0.44, 0, 0, 6],
        [0.58, 0, 0, 3],
        [0.73, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { TreePalm as TreePalmIcon };
