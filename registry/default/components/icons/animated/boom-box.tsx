"use client";
// Generated from icons/motion/boom-box.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BoomBox as BoomBoxStatic } from "@/registry/default/components/icons/boom-box";

export const BoomBox = /* @__PURE__ */ createAnimatedIcon(BoomBoxStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [8, 15],
      run: [
        [0],
        [0.1, 0, 1, 0, 1.26],
        [0.19, 0, -0.5],
        [0.28, 0, 1, 0, 0.9],
        [0.37, 0, -0.5],
        [0.46, 0, 1, 0, 1.26],
        [0.64, 0, 0.5, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [6],
      origin: [16, 15],
      run: [
        [0],
        [0.1, 0, 1, 0, 0.9],
        [0.19, 0, -0.5],
        [0.28, 0, 1, 0, 1.26],
        [0.37, 0, -0.5],
        [0.46, 0, 1, 0, 0.9],
        [0.64, 0, 0.5, 0, 1.26],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2, 3, 4],
      run: [
        [0],
        [0.1, 0, 1],
        [0.19, 0, -0.5],
        [0.28, 0, 1],
        [0.37, 0, -0.5],
        [0.46, 0, 1],
        [0.64, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { BoomBox as BoomBoxIcon };
