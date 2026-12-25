"use client";
// Generated from icons/motion/pen-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PenOff as PenOffStatic } from "@/registry/default/components/icons/pen-off";

export const PenOff = /* @__PURE__ */ createAnimatedIcon(PenOffStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 7],
      run: [
        [0],
        [0.14, -0.495, 0.495],
        [0.32, 1.697, -1.697, 9],
        [0.48, 1.485, -1.485, -7],
        [0.64, -0.495, 0.495],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.14, 0.212, -0.212],
        [0.32, -1.061, 1.061],
        [0.48, -0.849, 0.849],
        [0.64, 0.212, -0.212],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { PenOff as PenOffIcon };
