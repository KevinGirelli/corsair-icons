"use client";
// Generated from icons/motion/equal-approximately.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EqualApproximately as EqualApproximatelyStatic } from "@/registry/default/components/icons/equal-approximately";

export const EqualApproximately = /* @__PURE__ */ createAnimatedIcon(EqualApproximatelyStatic, {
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
        [0.15, 0, -0.6, 4],
        [0.3, 0, 0.4, -4],
        [0.45, 0, -0.8, 6],
        [0.6, 0, 0.4, -3],
        [0.78, 0, 0, 0, 1.08, 0.8],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 15],
      run: [
        [0],
        [0.15, 0, 0.4, -3],
        [0.3, 0, -0.4, 4],
        [0.45, 0, 0.7, -6],
        [0.6, 0, -0.3, 3],
        [0.78, 0, 0, 0, 1.08, 0.8],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.45],
        [0.6, -0.6],
        [0.78, 1.1],
        [0.91, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { EqualApproximately as EqualApproximatelyIcon };
