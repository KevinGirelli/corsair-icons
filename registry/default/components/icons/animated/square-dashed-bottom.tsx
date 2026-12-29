"use client";
// Generated from icons/motion/square-dashed-bottom.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDashedBottom as SquareDashedBottomStatic } from "@/registry/default/components/icons/square-dashed-bottom";

export const SquareDashedBottom = /* @__PURE__ */ createAnimatedIcon(SquareDashedBottomStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [9.5, 21],
      run: [
        [0],
        [0.14, 0, 1],
        [0.28, 0, -0.3],
        [0.42, 0, 1.2],
        [0.56, 0, -0.3],
        [0.74, 0, 1.8],
        [0.9, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [14.5, 21],
      run: [
        [0],
        [0.14],
        [0.28, 0, 1],
        [0.42, 0, -0.3],
        [0.56, 0, 1.3],
        [0.74, 0, 1.7],
        [0.9, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 3],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.28, 0, 0, -3],
        [0.42, 0, 0, 5],
        [0.56, 0, 0, -5],
        [0.74, 0, -1.4, 2],
        [0.9, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { SquareDashedBottom as SquareDashedBottomIcon };
