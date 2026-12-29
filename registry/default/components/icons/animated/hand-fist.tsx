"use client";
// Generated from icons/motion/hand-fist.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HandFist as HandFistStatic } from "@/registry/default/components/icons/hand-fist";

export const HandFist = /* @__PURE__ */ createAnimatedIcon(HandFistStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.11, 0, -1.5, -7],
        [0.22, 0, 0.7],
        [0.34, 0, -1.5, -7],
        [0.45, 0, 0.7],
        [0.58, 0, -1.8, -9],
        [0.69, 0, 1.2, 0, 1.05, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [12, 22],
      run: [
        [0],
        [0.11, 0, -1.5, -7],
        [0.22, 0, 1],
        [0.34, 0, -1.5, -7],
        [0.45, 0, 1],
        [0.58, 0, -1.8, -9],
        [0.69, 0, 2, 0, 1.05, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { HandFist as HandFistIcon };
