"use client";
// Generated from icons/motion/tent-tree.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TentTree as TentTreeStatic } from "@/registry/default/components/icons/tent-tree";

export const TentTree = /* @__PURE__ */ createAnimatedIcon(TentTreeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [17, 14],
      run: [
        [0],
        [0.12, 0, 0, 7],
        [0.26, 0, 0, -7],
        [0.38, 0, 0, 3],
        [0.58, 0, 0, 11],
        [0.7, 0, 0, 7],
        [0.84, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [4, 5, 6],
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.97, 1],
        [0.28, 0, 0, 0, 1.01, 1],
        [0.46, 0, 0, 0, 0.91, 1],
        [0.62, 0, 0, 0, 1.04, 1],
        [0.8, 0, 0, 0, 0.98, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [4, 4],
      run: [
        [0],
        [0.13, 0.6, 0, 0, 0.93],
        [0.27, -0.4, 0, 0, 1.05],
        [0.42, 0, 0, 0, 0.88],
        [0.62, 1, 0, 0, 1.12],
        [0.81, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { TentTree as TentTreeIcon };
