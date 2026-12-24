"use client";
// Generated from icons/motion/sparkles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sparkles as SparklesStatic } from "@/registry/default/components/icons/sparkles";

export const Sparkles = /* @__PURE__ */ createAnimatedIcon(SparklesStatic, {
  duration: 600,
  easing: "ease-in-out",
  cycle: 1800,
  tracks: [
    {
      parts: [0],
      run: [
        [0, 0, 0, -90],
        [0.35, 0, 0, -45, 0.85],
        [0.7],
        [1],
      ],
    },
    {
      parts: [1, 2],
      origin: [20, 4],
      run: [
        [0],
        [0.3],
        [0.55, 0, 0, 0, 0.4, 0.4, 0.4],
        [0.8],
        [1],
      ],
    },
    {
      parts: [3],
      origin: [4, 20],
      run: [
        [0],
        [0.5],
        [0.75, 0, 0, 0, 0.4, 0.4, 0.4],
        [1],
      ],
    },
  ],
  tone: [0],
});
export { Sparkles as SparklesIcon };
