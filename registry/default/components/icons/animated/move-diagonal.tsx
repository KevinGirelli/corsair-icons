"use client";
// Generated from icons/motion/move-diagonal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MoveDiagonal as MoveDiagonalStatic } from "@/registry/default/components/icons/move-diagonal";

export const MoveDiagonal = /* @__PURE__ */ createAnimatedIcon(MoveDiagonalStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0, 0, 0, -180],
        [0.18, 0, 1.4, -198, 0.94],
        [0.46, 0, -2, -50],
        [0.6, 0, 1.6, 12, 0.96],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
  ],
});
export { MoveDiagonal as MoveDiagonalIcon };
