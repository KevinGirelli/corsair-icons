"use client";
// Generated from icons/motion/refrigerator.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Refrigerator as RefrigeratorStatic } from "@/registry/default/components/icons/refrigerator";

export const Refrigerator = /* @__PURE__ */ createAnimatedIcon(RefrigeratorStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [19, 22],
      run: [
        [0],
        [0.11, 0, 0, 1.5],
        [0.21, 0, 0, -0.6],
        [0.33, 0, 0, 2.5],
        [0.43, 0, 0, -1],
        [0.52, 0, 0, 3.5, 0.98, 1],
        [0.66, 0, -1, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.43],
        [0.53, 0, 0.4],
        [0.66, 0, -1],
        [0.78, 0, 1],
        [0.9, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [15, 10],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 0.88],
        [0.21, 0, 0, 0, 1, 1.05],
        [0.33, 0, 0, 0, 1, 0.82],
        [0.43, 0, 0, 0, 1, 1.06],
        [0.53, 0, 0, 0, 1, 0.8],
        [0.68, 0, 0, 0, 1, 1.13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Refrigerator as RefrigeratorIcon };
