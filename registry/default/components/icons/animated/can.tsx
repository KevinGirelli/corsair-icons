"use client";
// Generated from icons/motion/can.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Can as CanStatic } from "@/registry/default/components/icons/can";

export const Can = /* @__PURE__ */ createAnimatedIcon(CanStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [21, 10.5],
      run: [
        [0],
        [0.12, 0, 0, 1],
        [0.23, 0, 0, -0.3],
        [0.35, 0, 0, 1.6],
        [0.47, 0, 0, -0.3],
        [0.59, 0, 0, 2],
        [0.75, 0, 0, 1.5, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 17],
      run: [
        [0],
        [0.23, 0, 0, 0, 0.9, 1],
        [0.47, 0, 0, 0, 0.85, 1],
        [0.59, 0, 0, 0, 0.8, 1],
        [0.75, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.23, 0, 0, 2],
        [0.35, 0, 0, -3],
        [0.47, 0, 0, 3],
        [0.59, 0, 0, 0, 1.03, 0.95],
        [0.74, 0, -1, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Can as CanIcon };
