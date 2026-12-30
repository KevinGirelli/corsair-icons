"use client";
// Generated from icons/motion/iv-bag.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { IvBag as IvBagStatic } from "@/registry/default/components/icons/iv-bag";

export const IvBag = /* @__PURE__ */ createAnimatedIcon(IvBagStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 11.5],
      run: [
        [0],
        [0.14, 0, 0.9],
        [0.29, 0, 0.6],
        [0.44, 0, 1.9],
        [0.59, 0, 1.6],
        [0.77, 0, -1.2],
        [0.9, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 18],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.29, 0, 0, -2],
        [0.44, 0, 0, 5],
        [0.59, 0, 0, -3],
        [0.77, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.29, 0, 0, -1.5],
        [0.59, 0, 0, 2],
        [0.77, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { IvBag as IvBagIcon };
