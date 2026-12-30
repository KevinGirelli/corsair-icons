"use client";
// Generated from icons/motion/tree-deciduous.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TreeDeciduous as TreeDeciduousStatic } from "@/registry/default/components/icons/tree-deciduous";

export const TreeDeciduous = /* @__PURE__ */ createAnimatedIcon(TreeDeciduousStatic, {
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
        [0.1, 0, 0, 4],
        [0.19, 0, 0, -3],
        [0.38, 0, 0, 6],
        [0.48, 0, 0, -4],
        [0.67, 0, 0, -7, 1.02, 0.96],
        [0.8, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 0, 1],
        [0.19],
        [0.38, 0, 0, 3],
        [0.48, 0, 0, -1],
        [0.67, 0, 0, -6],
        [0.8, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { TreeDeciduous as TreeDeciduousIcon };
