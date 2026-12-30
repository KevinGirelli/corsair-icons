"use client";
// Generated from icons/motion/donut.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Donut as DonutStatic } from "@/registry/default/components/icons/donut";

export const Donut = /* @__PURE__ */ createAnimatedIcon(DonutStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 6],
        [0.21, 0, 0, 2],
        [0.33, 0, 0, 9],
        [0.45, 0, 0, 4],
        [0.6, 0, 0, 13],
        [0.78, 0, 0, -12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.21, 0, 0, 0, 1.06],
        [0.45, 0, 0, 0, 1.09],
        [0.6, 0, 0, 0, 0.86],
        [0.78, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, -1.5],
        [0.33, 0, 0, -2],
        [0.45, 0, 0, 1],
        [0.6, 0, 0, 0, 1.03, 0.95],
        [0.78, 0, -1, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Donut as DonutIcon };
