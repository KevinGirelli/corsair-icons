"use client";
// Generated from icons/motion/circle-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleMinus as CircleMinusStatic } from "@/registry/default/components/icons/circle-minus";

export const CircleMinus = /* @__PURE__ */ createAnimatedIcon(CircleMinusStatic, {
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
        [0.34, 0, 4.6, 7, 0.76, 1],
        [0.46, 0, 4.4, -6, 0.8, 1],
        [0.64, 0, -1.2, 9, 1.12, 1],
        [0.77, 0, 0.4, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.34, 0, -1.2],
        [0.46, 0, -1.2],
        [0.66, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { CircleMinus as CircleMinusIcon };
