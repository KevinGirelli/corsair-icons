"use client";
// Generated from icons/motion/triangle-dashed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TriangleDashed as TriangleDashedStatic } from "@/registry/default/components/icons/triangle-dashed";

export const TriangleDashed = /* @__PURE__ */ createAnimatedIcon(TriangleDashedStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7, 8],
      origin: [12, 15],
      run: [
        [0],
        [0.14, 0, 0, 9],
        [0.28, 0, 0, -7],
        [0.42, 0, 0, 14, 0.95],
        [0.56, 0, 0, -10],
        [0.75, 0, 0, 20, 1.04],
        [0.9, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, -0.6],
        [0.28],
        [0.42, 0, -1],
        [0.56],
        [0.75, 0, -0.8],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { TriangleDashed as TriangleDashedIcon };
