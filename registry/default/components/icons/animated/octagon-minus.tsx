"use client";
// Generated from icons/motion/octagon-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { OctagonMinus as OctagonMinusStatic } from "@/registry/default/components/icons/octagon-minus";

export const OctagonMinus = /* @__PURE__ */ createAnimatedIcon(OctagonMinusStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 1.8],
        [0.34, 0, -2.8, -7],
        [0.44, 0, -3, 6],
        [0.54, 0, -3, -5],
        [0.68, 0, 2.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.12],
        [0.34, 0, 0, 0, 1.03, 0.95],
        [0.54, 0, 0, 0, 1.03, 0.95],
        [0.67],
        [0.76, 0, -1.4],
        [1],
      ],
      easing: ["linear", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { OctagonMinus as OctagonMinusIcon };
