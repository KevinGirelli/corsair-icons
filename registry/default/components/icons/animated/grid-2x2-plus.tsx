"use client";
// Generated from icons/motion/grid-2x2-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Grid2x2Plus as Grid2x2PlusStatic } from "@/registry/default/components/icons/grid-2x2-plus";

export const Grid2x2Plus = /* @__PURE__ */ createAnimatedIcon(Grid2x2PlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [19, 19],
      run: [
        [0],
        [0.2, -3, -3, 0, 0.3, 1],
        [0.36, -3, -3, 0, 0.3, 1],
        [0.6, 0.4, 0.4, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [19, 19],
      run: [
        [0],
        [0.2, -3, -3, 0, 1, 0.3],
        [0.36, -3, -3, 0, 1, 0.3],
        [0.6, 0.4, 0.4, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.34],
        [0.52, -1.4, -1.4],
        [0.74, 0.3, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Grid2x2Plus as Grid2x2PlusIcon };
