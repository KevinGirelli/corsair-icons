"use client";
// Generated from icons/motion/square-dashed-top-solid.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDashedTopSolid as SquareDashedTopSolidStatic } from "@/registry/default/components/icons/square-dashed-top-solid";

export const SquareDashedTopSolid = /* @__PURE__ */ createAnimatedIcon(SquareDashedTopSolidStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [12, 3],
      run: [
        [0],
        [0.14, 0, -0.7],
        [0.28, 0, 0.2],
        [0.42, 0, -1],
        [0.56, 0, 0.2],
        [0.75, 0, -1.5],
        [0.9, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0, 8],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, -0.8],
        [0.28, 0, 0.2],
        [0.42, 0, -1.1],
        [0.56, 0, 0.2],
        [0.75, 0, -0.6],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, -2],
        [0.28, 0, 0, 3],
        [0.42, 0, 0, -4],
        [0.56, 0, 0, 5],
        [0.75, 0, 0, -7],
        [0.9, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareDashedTopSolid as SquareDashedTopSolidIcon };
