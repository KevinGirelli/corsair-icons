"use client";
// Generated from icons/motion/forklift.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Forklift as ForkliftStatic } from "@/registry/default/components/icons/forklift";

export const Forklift = /* @__PURE__ */ createAnimatedIcon(ForkliftStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [16, 19],
      run: [
        [0],
        [0.12, 0, -1.6],
        [0.22, 0, -1.2],
        [0.35, 0, -3.6],
        [0.5, 0, -3.9],
        [0.63, 0, -0.2],
        [0.78, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      origin: [13, 21],
      run: [
        [0],
        [0.12, 0, 0, 1.5],
        [0.22, 0, 0, -0.5],
        [0.36, 0, 0, 4],
        [0.5, 0, 0, 7],
        [0.64, 0, 0, -1.5],
        [0.8, 0, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [6],
      origin: [5, 19],
      run: [
        [0],
        [0.36],
        [0.52, 0, 1.2],
        [0.64],
        [0.74, 0, -0.8],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "", 0.7],
    },
  ],
});
export { Forklift as ForkliftIcon };
