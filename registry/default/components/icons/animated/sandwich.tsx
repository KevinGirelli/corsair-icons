"use client";
// Generated from icons/motion/sandwich.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sandwich as SandwichStatic } from "@/registry/default/components/icons/sandwich";

export const Sandwich = /* @__PURE__ */ createAnimatedIcon(SandwichStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 11],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.94],
        [0.24, 0, 0, 0, 1, 1.02],
        [0.36, 0, 0, 0, 1, 0.91],
        [0.48, 0, 0, 0, 1, 1.03],
        [0.6, 0, 0, 0, 1, 0.87],
        [0.75, 0, 0, 0, 1, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2, 3],
      origin: [13, 15],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 1.04],
        [0.36, 0, 0, 0, 1, 0.96],
        [0.48, 0, 0, 0, 1, 1.06],
        [0.6, 0, 0, 0, 1, 0.9],
        [0.75, 0, 0, 0, 1, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.12, 0, 0.4],
        [0.24, 0, 0, 0.8],
        [0.36, 0, 0.6],
        [0.48, 0, 0, -1.2],
        [0.6, 0, 0, 0, 1.03, 0.97],
        [0.75, 0, -1, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Sandwich as SandwichIcon };
