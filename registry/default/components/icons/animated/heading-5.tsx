"use client";
// Generated from icons/motion/heading-5.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heading5 as Heading5Static } from "@/registry/default/components/icons/heading-5";

export const Heading5 = /* @__PURE__ */ createAnimatedIcon(Heading5Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [17, 13],
      run: [
        [0],
        [0.1, 0, 0.4],
        [0.28, 1, -3.6, -16],
        [0.4, 0.8, -3.4, -8],
        [0.52, 1, -3.6, -16],
        [0.68, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.56],
        [0.68, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0, 1, 2],
      origin: [12, 18],
      run: [
        [0],
        [0.22],
        [0.4, -0.8, 0, 6],
        [0.56, -0.8, 0, 6],
        [0.74, 0, 0, -1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Heading5 as Heading5Icon };
