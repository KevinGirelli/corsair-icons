"use client";
// Generated from icons/motion/circle-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleOff as CircleOffStatic } from "@/registry/default/components/icons/circle-off";

export const CircleOff = /* @__PURE__ */ createAnimatedIcon(CircleOffStatic, {
  duration: 575,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1725,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 2, 0.94],
        [0.28, 0, 0, -2],
        [0.42, 0, 0, 2.5, 0.92],
        [0.56, 0, 0, -2],
        [0.76, 0, 0, 0, 1.03],
        [0.91, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.42, 0.75, -0.75],
        [0.56],
        [0.76, 0.5, -0.5],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 2],
      run: [
        [0],
        [0.14, 0, 0, 4],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 7],
        [0.56, 0, 0, -5],
        [0.76, 0, 0, 2],
        [0.91, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.42, -0.75, 0.75],
        [0.56],
        [0.76, -0.5, 0.5],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
  ],
});
export { CircleOff as CircleOffIcon };
