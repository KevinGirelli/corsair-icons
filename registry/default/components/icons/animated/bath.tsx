"use client";
// Generated from icons/motion/bath.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bath as BathStatic } from "@/registry/default/components/icons/bath";

export const Bath = /* @__PURE__ */ createAnimatedIcon(BathStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.22, 0, 0, 1],
        [0.34, 0, 0, 2.6],
        [0.44, 0, 0, -1],
        [0.53, 0, 0.4],
        [0.67, 0, -0.7, -2, 1.08, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [9, 5],
      run: [
        [0],
        [0.22],
        [0.34, 0, 0, 8],
        [0.44, 0, 0, -4],
        [0.53, 0, 0, 12],
        [0.68, 0, 0, -20],
        [0.85, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 1.2],
        [0.22],
        [0.34, 0, 0, -1.8],
        [0.44],
        [0.53, 0, 0, 0, 1.03, 0.94],
        [0.67, 0, -1.2, 2, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Bath as BathIcon };
