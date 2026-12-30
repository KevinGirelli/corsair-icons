"use client";
// Generated from icons/motion/line-dot-top-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LineDotTopVertical as LineDotTopVerticalStatic } from "@/registry/default/components/icons/line-dot-top-vertical";

export const LineDotTopVertical = /* @__PURE__ */ createAnimatedIcon(LineDotTopVerticalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 9],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.92],
        [0.28, 0, 0, 0, 1.08],
        [0.42, 0, 0, 0, 0.88],
        [0.56, 0, 0, 0, 1.1],
        [0.75, 0, 0, 0, 1.2],
        [0.9, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, -3],
        [0.28, 0, 0, 4],
        [0.42, 0, 0, -4],
        [0.56, 0, 0, 6],
        [0.75, 0, 0, 8],
        [0.9, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { LineDotTopVertical as LineDotTopVerticalIcon };
