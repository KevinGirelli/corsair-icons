"use client";
// Generated from icons/motion/table-cells-merge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TableCellsMerge as TableCellsMergeStatic } from "@/registry/default/components/icons/table-cells-merge";

export const TableCellsMerge = /* @__PURE__ */ createAnimatedIcon(TableCellsMergeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 1.3],
        [0.42, 0, 0, 0, 1, 1.3],
        [0.58, 0, 0, 0, 1, 0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      origin: [12, 2],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 1.3],
        [0.42, 0, 0, 0, 1, 1.3],
        [0.58, 0, 0, 0, 1, 0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.42],
        [0.56, 0, -1.5],
        [0.74, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.42],
        [0.56, 0, 1.5],
        [0.74, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { TableCellsMerge as TableCellsMergeIcon };
