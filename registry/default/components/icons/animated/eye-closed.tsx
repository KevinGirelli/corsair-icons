"use client";
// Generated from icons/motion/eye-closed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EyeClosed as EyeClosedStatic } from "@/registry/default/components/icons/eye-closed";

export const EyeClosed = /* @__PURE__ */ createAnimatedIcon(EyeClosedStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 8],
      run: [
        [0],
        [0.24, 0, -1.4, 0, 1, 0.81],
        [0.42, 0, -1.4, 0, 1, 0.81],
        [0.6, 0, 0, 0, 1, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 4],
      run: [
        [0],
        [0.24, 0, -2.46],
        [0.42, 0, -2.46],
        [0.6, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.24, 0, -2.12],
        [0.42, 0, -2.12],
        [0.6, 0, 0.69],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { EyeClosed as EyeClosedIcon };
