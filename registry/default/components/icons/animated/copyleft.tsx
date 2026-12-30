"use client";
// Generated from icons/motion/copyleft.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Copyleft as CopyleftStatic } from "@/registry/default/components/icons/copyleft";

export const Copyleft = /* @__PURE__ */ createAnimatedIcon(CopyleftStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, -25],
        [0.28, 0, 0, 12],
        [0.43, 0, 0, -45],
        [0.58, 0, 0, 20],
        [0.75, 0, 0, -14, 1.15],
        [0.9, 0, 0, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.43, 0, 0, 0, 0.96],
        [0.58],
        [0.75, 0, 0, 0, 1.08],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Copyleft as CopyleftIcon };
