"use client";
// Generated from icons/motion/bubbles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bubbles as BubblesStatic } from "@/registry/default/components/icons/bubbles";

export const Bubbles = /* @__PURE__ */ createAnimatedIcon(BubblesStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [7.5, 4.5],
      run: [
        [0],
        [0.12, -0.4, -0.7],
        [0.25, 0, 0.1],
        [0.38, 0.4, -0.9],
        [0.5, 0, -0.4, 0, 0.9],
        [0.64, 0, -0.8, 0, 1.15],
        [0.82, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [18.5, 8.5],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.25, 0.4, -1],
        [0.38, 0, 0.2],
        [0.51, 0, 0.4, 0, 0.92],
        [0.67, 0, -1.2, 0, 1.12],
        [0.84, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 2],
      origin: [7.5, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.98],
        [0.25, 0, 0, 0, 1.02, 0.99],
        [0.38, 0, 0, 0, 1.04],
        [0.5, 0, 0, 0, 1.06, 1.03],
        [0.63, 0, 0, 0, 0.9],
        [0.8, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Bubbles as BubblesIcon };
