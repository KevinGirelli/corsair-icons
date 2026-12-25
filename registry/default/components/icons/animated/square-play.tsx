"use client";
// Generated from icons/motion/square-play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquarePlay as SquarePlayStatic } from "@/registry/default/components/icons/square-play";

export const SquarePlay = /* @__PURE__ */ createAnimatedIcon(SquarePlayStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.91],
        [0.3, 0, 0, 0, 0.91],
        [0.5, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.2, -0.8, 0, 0, 0.86],
        [0.3, -0.8, 0, 0, 0.86],
        [0.5, 0.8, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SquarePlay as SquarePlayIcon };
