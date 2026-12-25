"use client";
// Generated from icons/motion/table-of-contents.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TableOfContents as TableOfContentsStatic } from "@/registry/default/components/icons/table-of-contents";

export const TableOfContents = /* @__PURE__ */ createAnimatedIcon(TableOfContentsStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [3, 12],
      run: [
        [0],
        [0.1728, 0, 0, 0, 0.45, 1],
        [0.2304, 0, 0, 0, 0.45, 1],
        [0.3744, 0, 0, 0, 1.1, 1],
        [0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      origin: [3, 12],
      run: [
        [0],
        [0.14],
        [0.3128, 0, 0, 0, 0.45, 1],
        [0.3704, 0, 0, 0, 0.45, 1],
        [0.5144, 0, 0, 0, 1.1, 1],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      origin: [3, 12],
      run: [
        [0],
        [0.28],
        [0.4528, 0, 0, 0, 0.45, 1],
        [0.5104, 0, 0, 0, 0.45, 1],
        [0.6544, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.3168],
        [0.4464, 1.7],
        [0.72],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.14],
        [0.4568],
        [0.5864, 1.7],
        [0.86],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.28],
        [0.5968],
        [0.7264, 1.7],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { TableOfContents as TableOfContentsIcon };
