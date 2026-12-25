"use client";
// Generated from icons/motion/arrow-down-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDownUp as ArrowDownUpStatic } from "@/registry/default/components/icons/arrow-down-up";

export const ArrowDownUp = /* @__PURE__ */ createAnimatedIcon(ArrowDownUpStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 4],
      run: [
        [0],
        [0.1, 0, -1.2],
        [0.27, 0, 2, 0, 1, 1.013],
        [0.4, 0, 0.6],
        [0.58, 0, 3.6, 0, 1, 1.025],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [7, 20],
      run: [
        [0],
        [0.1, 0, -1.2, 0, 1.05, 1],
        [0.27, 0, 2.2, 0, 0.88, 1],
        [0.4, 0, 0.6, 0, 1.04, 1],
        [0.58, 0, 4, 0, 0.84, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [3],
      origin: [17, 20],
      run: [
        [0],
        [0.13, 0, 1, 0, 1, 0.988],
        [0.3, 0, -2, 0, 1, 1.013],
        [0.43, 0, -0.6],
        [0.61, 0, -3.6, 0, 1, 1.025],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [17, 4],
      run: [
        [0],
        [0.13, 0, 1.2, 0, 1.05, 1],
        [0.3, 0, -2.2, 0, 0.88, 1],
        [0.43, 0, -0.6, 0, 1.04, 1],
        [0.61, 0, -4, 0, 0.84, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { ArrowDownUp as ArrowDownUpIcon };
