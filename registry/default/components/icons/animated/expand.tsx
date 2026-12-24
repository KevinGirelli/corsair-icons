"use client";
// Generated from icons/motion/expand.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Expand as ExpandStatic } from "@/registry/default/components/icons/expand";

export const Expand = /* @__PURE__ */ createAnimatedIcon(ExpandStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [15, 15],
      run: [
        [0],
        [0.22, -1.4, -1.4, 0, 0.78],
        [0.44, 1.4, 1.4, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1, 3],
      origin: [15, 9],
      run: [
        [0],
        [0.22, -1.4, 1.4, 0, 0.78],
        [0.44, 1.4, -1.4, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [4, 5],
      origin: [9, 15],
      run: [
        [0],
        [0.22, 1.4, -1.4, 0, 0.78],
        [0.44, -1.4, 1.4, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [6, 7],
      origin: [9, 9],
      run: [
        [0],
        [0.22, 1.4, 1.4, 0, 0.78],
        [0.44, -1.4, -1.4, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { Expand as ExpandIcon };
