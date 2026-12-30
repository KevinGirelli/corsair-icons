"use client";
// Generated from icons/motion/brain.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Brain as BrainStatic } from "@/registry/default/components/icons/brain";

export const Brain = /* @__PURE__ */ createAnimatedIcon(BrainStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7],
      origin: [12, 20],
      run: [
        [0],
        [0.15, 0, 0, -2, 1.05, 0.94],
        [0.3, 0, 0, 2, 0.97, 1.03],
        [0.45, 0, 0, -3, 1.06, 0.91],
        [0.62, 0, 0, 0, 1.02, 0.95],
        [0.78, 0, 0, 0, 0.97, 1.08],
        [0.9, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.15, -0.4],
        [0.3, 0.5],
        [0.45, -0.7],
        [0.62, 0, 1],
        [0.78, 0, -0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Brain as BrainIcon };
