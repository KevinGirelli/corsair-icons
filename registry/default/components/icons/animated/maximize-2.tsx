"use client";
// Generated from icons/motion/maximize-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Maximize2 as Maximize2Static } from "@/registry/default/components/icons/maximize-2";

export const Maximize2 = /* @__PURE__ */ createAnimatedIcon(Maximize2Static, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [14, 10],
      run: [
        [0],
        [0.24, -0.9, 0.9, 0, 0.88],
        [0.5, 1, -1, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [14, 10],
      run: [
        [0],
        [0.24, -1.74, 1.74],
        [0.5, 2.26, -2.26],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [10, 14],
      run: [
        [0],
        [0.24, 0.9, -0.9, 0, 0.88],
        [0.5, -1, 1, 0, 1.18],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [10, 14],
      run: [
        [0],
        [0.24, 1.74, -1.74],
        [0.5, -2.26, 2.26],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Maximize2 as Maximize2Icon };
