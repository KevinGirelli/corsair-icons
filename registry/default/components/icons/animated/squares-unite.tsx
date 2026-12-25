"use client";
// Generated from icons/motion/squares-unite.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquaresUnite as SquaresUniteStatic } from "@/registry/default/components/icons/squares-unite";

export const SquaresUnite = /* @__PURE__ */ createAnimatedIcon(SquaresUniteStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.11, 0.9],
        [0.36, 0, 0, 0, 0.9, 1.11],
        [0.56, 0, 0, 0, 1.05, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { SquaresUnite as SquaresUniteIcon };
