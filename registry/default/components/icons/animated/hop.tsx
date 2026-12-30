"use client";
// Generated from icons/motion/hop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hop as HopStatic } from "@/registry/default/components/icons/hop";

export const Hop = /* @__PURE__ */ createAnimatedIcon(HopStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1, 5, 7],
      origin: [4.9, 4.9],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.98],
        [0.24, 0, 0, 0, 1.01],
        [0.36, 0, 0, 0, 0.97],
        [0.48, 0, 0, 0, 1.01],
        [0.6, 0, 0, 0, 0.92],
        [0.76, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2, 3, 4],
      origin: [4.9, 4.9],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.99],
        [0.24, 0, 0, 0, 1.01],
        [0.36, 0, 0, 0, 0.96],
        [0.48, 0, 0, 0, 1.01],
        [0.6, 0, 0, 0, 0.91],
        [0.76, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [6],
      origin: [4.9, 4.9],
      run: [
        [0],
        [0.12, 0, 0, -7],
        [0.24, 0, 0, 5],
        [0.36, 0, 0, -10],
        [0.48, 0, 0, 7],
        [0.6, 0, 0, 9],
        [0.76, 0, 0, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [3, 3],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.24, 0, 0, -2],
        [0.36, 0, 0, 4.5],
        [0.48, 0, 0, -3],
        [0.6, 0, 0, 1],
        [0.76, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Hop as HopIcon };
