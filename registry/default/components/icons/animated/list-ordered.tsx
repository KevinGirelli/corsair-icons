"use client";
// Generated from icons/motion/list-ordered.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListOrdered as ListOrderedStatic } from "@/registry/default/components/icons/list-ordered";

export const ListOrdered = /* @__PURE__ */ createAnimatedIcon(ListOrderedStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      run: [
        [0],
        [0.1, 0, 0.8],
        [0.24, 0, -1.8],
        [0.38, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.28],
        [0.36, 0, 0.8],
        [0.5, 0, -1.8],
        [0.64, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.2],
        [0.34, 1.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.46],
        [0.6, 1.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [21, 19],
      run: [
        [0],
        [0.5],
        [0.64, 0, 0, 9],
        [0.78, 0, 0, 9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ListOrdered as ListOrderedIcon };
