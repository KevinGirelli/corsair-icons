"use client";
// Generated from icons/motion/circle-pile.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CirclePile as CirclePileStatic } from "@/registry/default/components/icons/circle-pile";

export const CirclePile = /* @__PURE__ */ createAnimatedIcon(CirclePileStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [20, 19],
      run: [
        [0],
        [0.13, 0.8],
        [0.26, -0.2],
        [0.4, 1.2],
        [0.54, -0.3],
        [0.73],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 5],
      run: [
        [0],
        [0.26],
        [0.4, 0, -0.5],
        [0.54, 0, -1.7],
        [0.73, 0, 0.3],
        [0.89, 0, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [2, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.26],
        [0.4, 0, -0.3],
        [0.54, 0, -1.1],
        [0.73, 0, 0.2],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, -2],
        [0.26, 0, 0, 1],
        [0.4, 0, 0, -3],
        [0.54, 0, -1, 2],
        [0.73, 0, 0, 0, 1.03, 0.95],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { CirclePile as CirclePileIcon };
