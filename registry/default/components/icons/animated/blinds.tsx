"use client";
// Generated from icons/motion/blinds.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Blinds as BlindsStatic } from "@/registry/default/components/icons/blinds";

export const Blinds = /* @__PURE__ */ createAnimatedIcon(BlindsStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4],
      origin: [14, 3],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 0.95],
        [0.22],
        [0.35, 0, 0, 0, 1, 0.91],
        [0.48, 0, 0, 0, 1, 0.9],
        [0.61, 0, 0, 0, 1, 1.02],
        [0.79, 0, 0, 0, 1, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [5],
      origin: [4, 3],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.05],
        [0.22],
        [0.35, 0, 0, 0, 1, 1.09],
        [0.48, 0, 0, 0, 1, 1.1],
        [0.61, 0, 0, 0, 1, 0.986],
        [0.79, 0, 0, 0, 1, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [6],
      origin: [4, 19],
      run: [
        [0],
        [0.12, 0, 0.7],
        [0.22],
        [0.35, 0, 1.26],
        [0.48, 0, 1.4],
        [0.61, 0, -0.2],
        [0.79, 0, 0.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Blinds as BlindsIcon };
