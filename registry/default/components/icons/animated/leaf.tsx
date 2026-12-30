"use client";
// Generated from icons/motion/leaf.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Leaf as LeafStatic } from "@/registry/default/components/icons/leaf";

export const Leaf = /* @__PURE__ */ createAnimatedIcon(LeafStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5.4, 16],
      run: [
        [0],
        [0.11, 0, 0, -4],
        [0.22, 0, 0, 1],
        [0.36, 0, 0, -6],
        [0.49, 0, 0, 2],
        [0.64, 0, 0, 1],
        [0.82, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [2, 21],
      run: [
        [0],
        [0.11, 0, 0, -3],
        [0.22, 0, 0, 1],
        [0.36, 0, 0, -4],
        [0.49, 0, 0, 1.5],
        [0.64],
        [0.82, 0, 0.4, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Leaf as LeafIcon };
