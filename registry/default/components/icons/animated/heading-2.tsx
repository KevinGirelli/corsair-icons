"use client";
// Generated from icons/motion/heading-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heading2 as Heading2Static } from "@/registry/default/components/icons/heading-2";

export const Heading2 = /* @__PURE__ */ createAnimatedIcon(Heading2Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [19, 18],
      run: [
        [0],
        [0.16, 1.4, -0.6, 6],
        [0.36, -1.2, 0.2, -4],
        [0.52, -1, 0, -12],
        [0.74, 0.8, -0.4, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [0, 1, 2],
      origin: [8, 18],
      run: [
        [0],
        [0.2],
        [0.38, -0.9, 0.7, -3],
        [0.56, -1.2, -1.1, 3],
        [0.76, 0, 0.4, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { Heading2 as Heading2Icon };
