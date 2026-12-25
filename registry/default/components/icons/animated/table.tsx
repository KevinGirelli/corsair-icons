"use client";
// Generated from icons/motion/table.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Table as TableStatic } from "@/registry/default/components/icons/table";

export const Table = /* @__PURE__ */ createAnimatedIcon(TableStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [7.5, 6],
      run: [
        [0, 0, 0, 0, 1, 0.8, 0],
        [0.06, 0, 0, 0, 1, 0.8],
        [0.2, 9, 0, 0, 1, 0.8],
        [0.36, 0, 6, 0, 1, 0.8],
        [0.52, 9, 6, 0, 1, 0.8],
        [0.68, 0, 12, 0, 1, 0.8],
        [0.86, 9, 12, 0, 1, 0.8],
        [1, 9, 12, 0, 1, 0.8, 0],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "linear"],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.1],
        [0.18, 1.2],
        [0.3, -0.8],
        [0.46, 1],
        [0.62, -0.8],
        [0.78, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22],
        [0.32, 0, 1.1],
        [0.46, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.54],
        [0.64, 0, 1.1],
        [0.78, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
  add: [
    [
      "path",
      { d: "M6.5 6h2", opacity: "0" },
    ],
  ],
});
export { Table as TableIcon };
