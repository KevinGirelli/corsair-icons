"use client";
// Generated from icons/motion/nepali-rupee.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { NepaliRupee as NepaliRupeeStatic } from "@/registry/default/components/icons/nepali-rupee";

export const NepaliRupee = /* @__PURE__ */ createAnimatedIcon(NepaliRupeeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [5, 13],
      run: [
        [0],
        [0.13, 0, 0, -9],
        [0.26, 0, 0, 3],
        [0.39, 0, 0, -11],
        [0.52, 0, 0, 4],
        [0.71, 0, 0, -5],
        [0.88, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, -1, 3],
        [0.26, 0, 0.2, 0, 1.02, 0.97],
        [0.39, 0, -1.2, 4],
        [0.52, 0, 0.2, 0, 1.03, 0.95],
        [0.71, 0, 0, -5, 0.99, 1.02],
        [0.88, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { NepaliRupee as NepaliRupeeIcon };
