"use client";
// Generated from icons/motion/line-dot-bottom-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LineDotBottomVertical as LineDotBottomVerticalStatic } from "@/registry/default/components/icons/line-dot-bottom-vertical";

export const LineDotBottomVertical = /* @__PURE__ */ createAnimatedIcon(LineDotBottomVerticalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1.08],
        [0.26, 0, 0, 0, 1, 0.95],
        [0.39, 0, 0, 0, 1, 1.1],
        [0.52, 0, 0, 0, 1, 0.92],
        [0.7, 0, 0, 0, 1, 0.84],
        [0.87, 0, 0, 0, 1, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.13, 0, 0.96],
        [0.26, 0, -0.6],
        [0.39, 0, 1.2],
        [0.52, 0, -0.96],
        [0.7, 0, -1.92],
        [0.87, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 3],
      run: [
        [0],
        [0.13, 0, 0, -3],
        [0.26, 0, 0, 4],
        [0.39, 0, 0, -3],
        [0.52, 0, 0, 6],
        [0.7, 0, -0.8, -7],
        [0.87, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { LineDotBottomVertical as LineDotBottomVerticalIcon };
