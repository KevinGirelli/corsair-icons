"use client";
// Generated from icons/motion/arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowUp as ArrowUpStatic } from "@/registry/default/components/icons/arrow-up";

export const ArrowUp = /* @__PURE__ */ createAnimatedIcon(ArrowUpStatic, {
  duration: 640,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1920,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 19],
      run: [
        [0],
        [0.2, 0, 0.6, 0, 1, 0.786],
        [0.36, 0, -1, 0, 1, 1.186],
        [0.52, 0, -3.8, 0, 1, 1.014],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [0],
      origin: [12, 5],
      run: [
        [0],
        [0.2, 0, 3.6, 0, 1.14, 1],
        [0.36, 0, -3.6, 0, 0.82, 1],
        [0.52, 0, -4, 0, 0.9, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { ArrowUp as ArrowUpIcon };
