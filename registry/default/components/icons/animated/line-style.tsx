"use client";
// Generated from icons/motion/line-style.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LineStyle as LineStyleStatic } from "@/registry/default/components/icons/line-style";

export const LineStyle = /* @__PURE__ */ createAnimatedIcon(LineStyleStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [5, 0, 2],
      origin: [12, 5],
      run: [
        [0],
        [0.14, 0, 1],
        [0.28],
        [0.74, 0, -0.8],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [3, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.28, 1],
        [0.42, -1],
        [0.56],
        [0.74, 0, 0, 0, 0.93, 1],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [4],
      origin: [3, 19],
      run: [
        [0],
        [0.28],
        [0.42, 0, 0, 0, 0.72, 1],
        [0.56, 0, 0, 0, 1.05, 1],
        [0.74, 0, 0, 0, 0.94, 1],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.56, 0, 0, -1],
        [0.74, 0, -1.2, 4],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { LineStyle as LineStyleIcon };
