"use client";
// Generated from icons/motion/forward.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Forward as ForwardStatic } from "@/registry/default/components/icons/forward";

export const Forward = /* @__PURE__ */ createAnimatedIcon(ForwardStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [4, 18],
      run: [
        [0],
        [0.22, 0, 0, 0, 0.86, 1],
        [0.5, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [20, 12],
      run: [
        [0],
        [0.22, -2.24, 0, 0, 1, 0.88],
        [0.5, 1.92, 0, 0, 1, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Forward as ForwardIcon };
