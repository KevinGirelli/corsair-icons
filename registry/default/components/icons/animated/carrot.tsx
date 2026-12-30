"use client";
// Generated from icons/motion/carrot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Carrot as CarrotStatic } from "@/registry/default/components/icons/carrot";

export const Carrot = /* @__PURE__ */ createAnimatedIcon(CarrotStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [15, 9],
      run: [
        [0],
        [0.11, 0, 0, 6, 1.04],
        [0.22, 0, 0, -3],
        [0.34, 0, 0, -9, 1.06],
        [0.45, 0, 0, 4],
        [0.58, 0, 0, 10, 0.92],
        [0.74, 0, 0, -8, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2],
      origin: [15, 9],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.02],
        [0.34, 0, 0, 0, 1.03],
        [0.58, 0, 0, 0, 0.92],
        [0.74, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [3, 21],
      run: [
        [0],
        [0.11, 0, 0, -2],
        [0.22, 0, 0, 1],
        [0.34, 0, 0, -4],
        [0.45, 0, 0, 1.5],
        [0.58, -0.4, 0.4, 2],
        [0.74, 1, -1, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Carrot as CarrotIcon };
