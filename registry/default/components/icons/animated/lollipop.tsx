"use client";
// Generated from icons/motion/lollipop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Lollipop as LollipopStatic } from "@/registry/default/components/icons/lollipop";

export const Lollipop = /* @__PURE__ */ createAnimatedIcon(LollipopStatic, {
  duration: 1100,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3300,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [11, 11],
      run: [
        [0],
        [0.1, 0, 0, 30],
        [0.19, 0, 0, 18],
        [0.31, 0, 0, 75],
        [0.41, 0, 0, 60],
        [0.85, 0, 0, 372],
        [1, 0, 0, 360],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [21, 21],
      run: [
        [0],
        [0.1, 0, 0, -3],
        [0.19, 0, 0, 1],
        [0.31, 0, 0, -4.5],
        [0.41, 0, 0, 1.5],
        [0.6, 0, 0, -6.5],
        [0.8, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Lollipop as LollipopIcon };
