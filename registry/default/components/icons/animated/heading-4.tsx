"use client";
// Generated from icons/motion/heading-4.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Heading4 as Heading4Static } from "@/registry/default/components/icons/heading-4";

export const Heading4 = /* @__PURE__ */ createAnimatedIcon(Heading4Static, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.18, -1.6, 0.4],
        [0.36, -1.7, 0.4],
        [0.48, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.18, 1.7, -1.9],
        [0.32, 1.7, -1.9],
        [0.46, 0.4, 0.6],
        [0.62, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [0, 3, 4],
      origin: [4, 18],
      run: [
        [0],
        [0.18, -0.7],
        [0.44, -0.7],
        [0.55, -1.6],
        [0.72, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Heading4 as Heading4Icon };
