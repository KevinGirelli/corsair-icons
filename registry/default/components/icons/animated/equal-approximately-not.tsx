"use client";
// Generated from icons/motion/equal-approximately-not.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EqualApproximatelyNot as EqualApproximatelyNotStatic } from "@/registry/default/components/icons/equal-approximately-not";

export const EqualApproximatelyNot = /* @__PURE__ */ createAnimatedIcon(EqualApproximatelyNotStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.85],
        [0.28, 0, 0, 7],
        [0.42, 0, 0, -6, 0.8],
        [0.58, 0, 0, 0, 0.72],
        [0.74, 0, 0, -9, 1.12],
        [0.89, 0, 0, 2, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, -0.8],
        [0.28, 0.8],
        [0.42, -1, 0, -3],
        [0.58, 0, 0, 0, 1.04, 0.9],
        [0.74, 1.2],
        [0.89, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { EqualApproximatelyNot as EqualApproximatelyNotIcon };
