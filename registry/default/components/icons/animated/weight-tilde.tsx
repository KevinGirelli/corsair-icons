"use client";
// Generated from icons/motion/weight-tilde.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WeightTilde as WeightTildeStatic } from "@/registry/default/components/icons/weight-tilde";

export const WeightTilde = /* @__PURE__ */ createAnimatedIcon(WeightTildeStatic, {
  duration: 675,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2025,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.11, 0, 0, -10],
        [0.22, 0, 0, 10],
        [0.33, 0, 0, -13],
        [0.44, 0, 0, 13],
        [0.56, 0, 0, 0, 0.82, 1],
        [0.7, 0, 0, 0, 1.12, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 8],
      run: [
        [0],
        [0.11, 0, 0, 4],
        [0.22, 0, 0, -4],
        [0.33, 0, 0, 6],
        [0.44, 0, 0, -6],
        [0.56, 0, 0, 0, 1, 0.9],
        [0.71, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, 1.5],
        [0.22, 0, 0, -1.5],
        [0.33, 0, 0, 2.2],
        [0.44, 0, 0, -2.2],
        [0.56, 0, 0.4],
        [0.7, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { WeightTilde as WeightTildeIcon };
