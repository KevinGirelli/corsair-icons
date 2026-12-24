"use client";
// Generated from icons/motion/biohazard.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Biohazard as BiohazardStatic } from "@/registry/default/components/icons/biohazard";

export const Biohazard = /* @__PURE__ */ createAnimatedIcon(BiohazardStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.26, -1.299, -0.75],
        [0.38, -1.299, -0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3, 4],
      run: [
        [0],
        [0.26, 1.299, -0.75],
        [0.38, 1.299, -0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [5, 6],
      run: [
        [0],
        [0.26, 0, 1.5],
        [0.38, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [7, 8, 9],
      origin: [12, 11.9],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.9],
        [0.38, 0, 0, 0, 0.9],
        [0.56, 0, 0, 0, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 11.9],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.8],
        [0.38, 0, 0, 0, 0.8],
        [0.56, 0, 0, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Biohazard as BiohazardIcon };
