"use client";
// Generated from icons/motion/list-sort-descending.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListSortDescending as ListSortDescendingStatic } from "@/registry/default/components/icons/list-sort-descending";

export const ListSortDescending = /* @__PURE__ */ createAnimatedIcon(ListSortDescendingStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.12, 0, 1.8],
        [0.32, 0, -1.4],
        [0.52, 0, 1],
        [0.72, 0, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.22],
        [0.32, 0, 1.5],
        [0.45, 0, -1.1],
        [0.58, 0, 0.8],
        [0.72, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.44],
        [0.51, 0, 1.2],
        [0.59, 0, -0.9],
        [0.67, 0, 0.7],
        [0.75, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { ListSortDescending as ListSortDescendingIcon };
