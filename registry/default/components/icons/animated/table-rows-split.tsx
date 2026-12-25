"use client";
// Generated from icons/motion/table-rows-split.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TableRowsSplit as TableRowsSplitStatic } from "@/registry/default/components/icons/table-rows-split";

export const TableRowsSplit = /* @__PURE__ */ createAnimatedIcon(TableRowsSplitStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3, 8, 0, 4],
      run: [
        [0],
        [0.1, 1.6],
        [0.22, -1.6],
        [0.34, 1.6],
        [0.46, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.7],
    },
    {
      parts: [1, 5, 6, 9],
      origin: [3, 14],
      run: [
        [0],
        [0.42],
        [0.54, 0, 1.6],
        [0.66, 0, 1.6],
        [0.8, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2, 7, 10],
      run: [
        [0],
        [0.46],
        [0.56, 0, -1.4],
        [0.68, 0, -1.4],
        [0.82, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { TableRowsSplit as TableRowsSplitIcon };
