"use client";
// Generated from icons/motion/arrow-right-from-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowRightFromLine as ArrowRightFromLineStatic } from "@/registry/default/components/icons/arrow-right-from-line";

export const ArrowRightFromLine = /* @__PURE__ */ createAnimatedIcon(ArrowRightFromLineStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [7, 12],
      run: [
        [0],
        [0.16, 0.9, 0, 0, 1.057, 1],
        [0.26, 0.4, 0, 0, 1.007, 1],
        [0.42, 1.5, 0, 0, 1.079, 1],
        [0.56, 3.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [21, 12],
      run: [
        [0],
        [0.16, 1.7, 0, 0, 1, 0.92],
        [0.26, 0.5],
        [0.42, 2.6, 0, 0, 1, 0.88],
        [0.56, 3.4, 0, 0, 1, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.16, 1],
        [0.26, 0.4],
        [0.42, 1.9],
        [0.52, -2],
        [0.7, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
  ],
});
export { ArrowRightFromLine as ArrowRightFromLineIcon };
