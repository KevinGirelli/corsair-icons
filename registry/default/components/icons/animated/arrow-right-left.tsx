"use client";
// Generated from icons/motion/arrow-right-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowRightLeft as ArrowRightLeftStatic } from "@/registry/default/components/icons/arrow-right-left";

export const ArrowRightLeft = /* @__PURE__ */ createAnimatedIcon(ArrowRightLeftStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [4, 7],
      run: [
        [0],
        [0.176, 0.6, 0, 0, 0.763, 1],
        [0.352, 3],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [20, 7],
      run: [
        [0],
        [0.176, -3.2, 0, 0, 1, 1.1],
        [0.352, 3, 0, 0, 1, 0.86],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [20, 17],
      run: [
        [0],
        [0.2],
        [0.376, -0.6, 0, 0, 0.763, 1],
        [0.552, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [4, 17],
      run: [
        [0],
        [0.2],
        [0.376, 3.2, 0, 0, 1, 1.1],
        [0.552, -3, 0, 0, 1, 0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { ArrowRightLeft as ArrowRightLeftIcon };
