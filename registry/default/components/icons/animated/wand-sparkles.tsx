"use client";
// Generated from icons/motion/wand-sparkles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WandSparkles as WandSparklesStatic } from "@/registry/default/components/icons/wand-sparkles";

export const WandSparkles = /* @__PURE__ */ createAnimatedIcon(WandSparklesStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [3, 21],
      run: [
        [0],
        [0.2, 0, 0, -7],
        [0.44, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [4, 7],
      origin: [10, 3],
      run: [
        [0],
        [0.1],
        [0.282, 0, 0, -45, 0.4],
        [0.52, 0, 0, 12, 1.25],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 5],
      origin: [5, 8],
      run: [
        [0],
        [0.2],
        [0.382, 0, 0, -45, 0.4],
        [0.62, 0, 0, 12, 1.25],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3, 6],
      origin: [19, 16],
      run: [
        [0],
        [0.3],
        [0.482, 0, 0, -45, 0.4],
        [0.72, 0, 0, 12, 1.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { WandSparkles as WandSparklesIcon };
