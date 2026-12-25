"use client";
// Generated from icons/motion/heading-6.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heading6 as Heading6Static } from "@/registry/default/components/icons/heading-6";

export const Heading6 = /* @__PURE__ */ createAnimatedIcon(Heading6Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [8, 18],
      run: [
        [0],
        [0.12, 0, -1.8],
        [0.22, 0, 0.7],
        [0.34],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [4],
      origin: [17, 16],
      run: [
        [0],
        [0.18],
        [0.28, 0, 0, 0, 0.3],
        [0.42, 0, 0, 0, 0.3],
        [0.54, 0, 0, -10, 0.62],
        [0.64, 0, 0, 8, 0.55],
        [0.8, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [3],
      origin: [19, 18],
      run: [
        [0],
        [0.18],
        [0.3, 0, 0, 0, 0.86],
        [0.6, 0, 0, 0, 0.92],
        [0.78, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Heading6 as Heading6Icon };
