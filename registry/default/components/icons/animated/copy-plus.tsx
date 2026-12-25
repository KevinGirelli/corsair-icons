"use client";
// Generated from icons/motion/copy-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CopyPlus as CopyPlusStatic } from "@/registry/default/components/icons/copy-plus";

export const CopyPlus = /* @__PURE__ */ createAnimatedIcon(CopyPlusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [15, 15],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.74],
        [0.24],
        [0.54],
        [0.66, 1.1, 1.1],
        [0.78, -0.5, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.14],
        [0.27, -0.7, -0.7],
        [0.4, -1.4, -1.4],
        [0.53, -2.1, -2.1],
        [0.72, -2.1, -2.1],
        [0.84, 0.3, 0.3],
        [1],
      ],
      easing: ["linear", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.54],
        [0.66, 1.1, 1.1],
        [0.78, -0.5, -0.5],
        [1],
      ],
      easing: ["linear", "", "", 0.5],
    },
  ],
});
export { CopyPlus as CopyPlusIcon };
