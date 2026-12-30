"use client";
// Generated from icons/motion/shrimp.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shrimp as ShrimpStatic } from "@/registry/default/components/icons/shrimp";

export const Shrimp = /* @__PURE__ */ createAnimatedIcon(ShrimpStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [13, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 1, 0.4],
        [0.27, 0, 0, 0, 1.1],
        [0.4, 0, 0, 0, 1, 1, 0.35],
        [0.52, 0, 0, 0, 1, 1, 0.3],
        [0.66, 0, 0, 0, 1.15],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 1, 2, 4],
      origin: [13, 12],
      run: [
        [0],
        [0.13, 0, 0, 3],
        [0.27, 0, 0, -4],
        [0.4, 0, 0, 5],
        [0.52, 0, 0, 6],
        [0.66, 0, 0, -10],
        [0.8, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0.4],
        [0.27, -0.6, -0.4],
        [0.4, 0, 0.6],
        [0.52, 0, 0.8],
        [0.66, -1, -0.9],
        [0.8, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Shrimp as ShrimpIcon };
