"use client";
// Generated from icons/motion/bell-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BellMinus as BellMinusStatic } from "@/registry/default/components/icons/bell-minus";

export const BellMinus = /* @__PURE__ */ createAnimatedIcon(BellMinusStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 8],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.2, 1],
        [0.36, 0, 0, 0, 0.3, 1],
        [0.62, 0, 0, 0, 0.3, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 17],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.04],
        [0.4, 0, 0, 0, 0.86],
        [0.52, 0, 0, 0, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.18],
        [0.44, 0, -0.7, 0, 0.8],
        [0.6, 0, -0.7, 0, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { BellMinus as BellMinusIcon };
