"use client";
// Generated from icons/motion/brain-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BrainCog as BrainCogStatic } from "@/registry/default/components/icons/brain-cog";

export const BrainCog = /* @__PURE__ */ createAnimatedIcon(BrainCogStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [6, 7, 8, 9, 10, 11],
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0.7, 5],
        [0.25, 0, 0.1, 1],
        [0.4, 0, 1, 8],
        [0.53, 0, 1.2, 10],
        [0.67, 0, -1.5, -4],
        [0.82, 0, 0.2, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 1, 2, 3, 4, 5, 12, 13, 14],
      origin: [12, 12],
      run: [
        [0, 0, 0, -90],
        [0.14, 0.841, 1.087, -67],
        [0.25, 0.168, 0.451, -61],
        [0.4, 1.343, 1.444, -46],
        [0.53, 1.676, 1.697, -40],
        [0.67, -0.673, -1.126, 10],
        [0.82, 0.168, 0.551, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { BrainCog as BrainCogIcon };
