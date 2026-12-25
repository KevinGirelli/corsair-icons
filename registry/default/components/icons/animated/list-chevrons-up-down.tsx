"use client";
// Generated from icons/motion/list-chevrons-up-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListChevronsUpDown as ListChevronsUpDownStatic } from "@/registry/default/components/icons/list-chevrons-up-down";

export const ListChevronsUpDown = /* @__PURE__ */ createAnimatedIcon(ListChevronsUpDownStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.12, 0, -1.8],
        [0.24],
        [0.34, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.36],
        [0.48, 0, 1.8],
        [0.6],
        [0.7, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.1008],
        [0.2856, 0, -1.8],
        [0.4032, 0, -1.8],
        [0.6048, 0, 1.8],
        [0.84],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.08],
        [0.1808],
        [0.3656, 0, -1.8],
        [0.4832, 0, -1.8],
        [0.6848, 0, 1.8],
        [0.92],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16],
        [0.2608],
        [0.4456, 0, -1.8],
        [0.5632, 0, -1.8],
        [0.7648, 0, 1.8],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { ListChevronsUpDown as ListChevronsUpDownIcon };
