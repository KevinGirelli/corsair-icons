"use client";
// Generated from icons/motion/transgender.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Transgender as TransgenderStatic } from "@/registry/default/components/icons/transgender";

export const Transgender = /* @__PURE__ */ createAnimatedIcon(TransgenderStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 7],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -0.4],
        [0.26, 0, -0.8],
        [0.4, 0, 0.6],
        [0.53, 1.045, 0.455, 6],
        [0.67, -1.045, 0.455, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [3, 4, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -0.4, -6],
        [0.26, 0, -0.8, -10],
        [0.4, 0, 0.6, 9],
        [0.53, 1.045, 0.455, 16],
        [0.67, -1.045, 0.455, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [2, 5],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, -0.4, 6],
        [0.26, 0, -0.8, 10],
        [0.4, 0, 0.6, -9],
        [0.53, 1.045, 0.455, -4],
        [0.67, -1.045, 0.455, -16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Transgender as TransgenderIcon };
