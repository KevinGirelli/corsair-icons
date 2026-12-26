"use client";
// Generated from icons/motion/fence.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Fence as FenceStatic } from "@/registry/default/components/icons/fence";

export const Fence = /* @__PURE__ */ createAnimatedIcon(FenceStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.1, 0, -1.8],
        [0.2],
        [0.54],
        [0.64, 0, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.09],
        [0.19, 0, -1.8],
        [0.29],
        [0.44],
        [0.54, 0, -1.6],
        [0.64],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [6],
      run: [
        [0],
        [0.18],
        [0.28, 0, -1.8],
        [0.36, 0, -0.2],
        [0.44, 0, -1.8],
        [0.54],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
  ],
});
export { Fence as FenceIcon };
