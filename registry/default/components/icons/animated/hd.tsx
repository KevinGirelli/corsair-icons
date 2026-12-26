"use client";
// Generated from icons/motion/hd.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Hd as HdStatic } from "@/registry/default/components/icons/hd";

export const Hd = /* @__PURE__ */ createAnimatedIcon(HdStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3],
      origin: [8, 12],
      run: [
        [0],
        [0.1, 0, 0.9],
        [0.28, 0, -0.7],
        [0.36, 0, -0.7, -6],
        [0.44, 0, -0.7, 6],
        [0.52, 0, -0.7, -6],
        [0.61, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      origin: [14, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.9, 1],
        [0.58, 0, 0, 0, 0.86, 0.96],
        [0.72, 0, 0, 0, 1.15, 1.06],
        [0.82, 0, 0, 0, 1.15, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 19],
      run: [
        [0],
        [0.52],
        [0.61, 0, 0, 0, 1.04, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Hd as HdIcon };
