"use client";
// Generated from icons/motion/square-round-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareRoundCorner as SquareRoundCornerStatic } from "@/registry/default/components/icons/square-round-corner";

export const SquareRoundCorner = /* @__PURE__ */ createAnimatedIcon(SquareRoundCornerStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [13, 11],
      run: [
        [0],
        [0.14, 0.8, -0.8],
        [0.28],
        [0.42, 1, -1],
        [0.56, 0, 0, 0, 0.92],
        [0.75, 0.4, -0.4, 0, 1.08],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [3, 21],
      run: [
        [0],
        [0.14, 0, 0, 2],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 3],
        [0.56, 0, 0, -4],
        [0.75, 0, 0, -6.5],
        [0.9, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareRoundCorner as SquareRoundCornerIcon };
