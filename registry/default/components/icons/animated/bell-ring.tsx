"use client";
// Generated from icons/motion/bell-ring.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BellRing as BellRingStatic } from "@/registry/default/components/icons/bell-ring";

export const BellRing = /* @__PURE__ */ createAnimatedIcon(BellRingStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 2],
      run: [
        [0],
        [0.1, 0, 0, -10],
        [0.24, 0, 0, 10],
        [0.38, 0, 0, -9],
        [0.52, 0, 0, 8],
        [0.7, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.15, 0, 0, -13],
        [0.29, 0, 0, 13],
        [0.43, 0, 0, -12],
        [0.57, 0, 0, 10],
        [0.76, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 8],
      run: [
        [0],
        [0.04, 0, 0, 0, 1, 1, 0.15],
        [0.14, 0, 0, 0, 1.1],
        [0.3, 0, 0, 0, 1, 1, 0.15],
        [0.42, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 8],
      run: [
        [0],
        [0.18, 0, 0, 0, 1, 1, 0.15],
        [0.28, 0, 0, 0, 1.1],
        [0.44, 0, 0, 0, 1, 1, 0.15],
        [0.56, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BellRing as BellRingIcon };
