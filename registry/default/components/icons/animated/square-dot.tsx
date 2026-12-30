"use client";
// Generated from icons/motion/square-dot.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDot as SquareDotStatic } from "@/registry/default/components/icons/square-dot";

export const SquareDot = /* @__PURE__ */ createAnimatedIcon(SquareDotStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -16],
        [0.25, 0, 0, 6],
        [0.38, 0, 0, 22, 0.96],
        [0.5, 0, 0, -8],
        [0.69, 0, 0, -34, 0.84],
        [0.86, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, -0.8],
        [0.25, 0, 0.2],
        [0.38, 0, -1],
        [0.5, 0, 0.2, 0, 1.02, 0.96],
        [0.69, 0, -1.8],
        [0.86, 0, 0.2, 0, 1.03, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareDot as SquareDotIcon };
