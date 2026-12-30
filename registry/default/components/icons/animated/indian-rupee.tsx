"use client";
// Generated from icons/motion/indian-rupee.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { IndianRupee as IndianRupeeStatic } from "@/registry/default/components/icons/indian-rupee";

export const IndianRupee = /* @__PURE__ */ createAnimatedIcon(IndianRupeeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [6, 13],
      run: [
        [0],
        [0.14, 0, 0, -6],
        [0.28, 0, 0, 5],
        [0.42, 0, 0, -8],
        [0.56, 0, 0, 6],
        [0.74, 0, 0, -11],
        [0.89, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.14, 0.8],
        [0.28, -0.8],
        [0.42, 1],
        [0.56, -1],
        [0.74, 0, 0, 0, 1.1, 1],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.28, 0, 0, -3],
        [0.42, 0, -0.5, 5],
        [0.56, 0, 0, -5],
        [0.74, 0, -1, 4],
        [0.89, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { IndianRupee as IndianRupeeIcon };
