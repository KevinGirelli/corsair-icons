"use client";
// Generated from icons/motion/handbag.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Handbag as HandbagStatic } from "@/registry/default/components/icons/handbag";

export const Handbag = /* @__PURE__ */ createAnimatedIcon(HandbagStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 8],
      run: [
        [0],
        [0.13, 0, 1.2],
        [0.26, 0, -0.3],
        [0.39, 0, 1.8],
        [0.52, 0, -0.4],
        [0.72, 0, -1.4],
        [0.87, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.03, 0.95],
        [0.26, 0, 0, 0, 0.99, 1.02],
        [0.39, 0, 0, 0, 1.04, 0.92],
        [0.52, 0, 0, 0, 0.98, 1.03],
        [0.72, 0, 0, 0, 0.97, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 3],
      run: [
        [0],
        [0.26, 0, 0, -3],
        [0.52, 0, 0, 4],
        [0.72, 0, -0.4, -7],
        [0.87, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Handbag as HandbagIcon };
