"use client";
// Generated from icons/motion/list-tree.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListTree as ListTreeStatic } from "@/registry/default/components/icons/list-tree";

export const ListTree = /* @__PURE__ */ createAnimatedIcon(ListTreeStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [8, 5],
      run: [
        [0],
        [0.16, 0, 0, 7],
        [0.36, 0, 0, -4],
        [0.56, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [13, 12],
      run: [
        [0],
        [0.1],
        [0.28, 0, 0, 11],
        [0.48, 0, 0, -6],
        [0.66, 0, 0, 3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [13, 19],
      run: [
        [0],
        [0.2],
        [0.4, 0, 0, 12],
        [0.58, 0, 0, -8],
        [0.76, 0, 0, 4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { ListTree as ListTreeIcon };
