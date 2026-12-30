"use client";
// Generated from icons/motion/engine.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Engine as EngineStatic } from "@/registry/default/components/icons/engine";

export const Engine = /* @__PURE__ */ createAnimatedIcon(EngineStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [13, 7],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 0.88],
        [0.16],
        [0.27, 0, 0, 0, 1, 0.82],
        [0.38],
        [0.5, 0, 0, 0, 1, 0.75],
        [0.63, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [6, 13],
      run: [
        [0],
        [0.08, 0, 0, 0, 1.06, 1],
        [0.16],
        [0.27, 0, 0, 0, 1.08, 1],
        [0.38],
        [0.5, 0, 0, 0, 0.85, 1],
        [0.63, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 20],
      run: [
        [0],
        [0.08, 0, 0, -1.5],
        [0.16, 0, 0, 0.5],
        [0.27, 0, 0, 2.4],
        [0.38, 0, 0, -0.8],
        [0.5, 0, 0.4],
        [0.63, 0, -1.2, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Engine as EngineIcon };
