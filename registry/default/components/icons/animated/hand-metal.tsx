"use client";
// Generated from icons/motion/hand-metal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HandMetal as HandMetalStatic } from "@/registry/default/components/icons/hand-metal";

export const HandMetal = /* @__PURE__ */ createAnimatedIcon(HandMetalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 0.8],
        [0.24, -0.8, -1.6, -9],
        [0.37, 0, 0.8],
        [0.51, 0.2, -1.6, 8],
        [0.65, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 1.8],
        [0.24, -0.8, -1.6, -9],
        [0.37, 0, 1.9],
        [0.51, 0.2, -1.6, 8],
        [0.65, 0, 1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { HandMetal as HandMetalIcon };
