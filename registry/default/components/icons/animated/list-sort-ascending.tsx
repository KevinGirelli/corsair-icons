"use client";
// Generated from icons/motion/list-sort-ascending.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListSortAscending as ListSortAscendingStatic } from "@/registry/default/components/icons/list-sort-ascending";

export const ListSortAscending = /* @__PURE__ */ createAnimatedIcon(ListSortAscendingStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0, 0, -2, 0, 1, 1, 0],
        [0.1],
        [0.28, 0, -9],
        [0.38, -5.4, -7],
        [0.52, -6.6, -15],
        [0.62, -12, -14],
        [0.76, -13, -15.4],
        [1, -13, -15.4, 0, 1, 1, 0],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "linear"],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.08],
        [0.2, 0, 1.3],
        [0.36, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.36],
        [0.46, 0, 1.3],
        [0.6, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.6],
        [0.7, 0, 1.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
  add: [
    [
      "path",
      { d: "M18 16h.01", opacity: "0" },
    ],
  ],
});
export { ListSortAscending as ListSortAscendingIcon };
