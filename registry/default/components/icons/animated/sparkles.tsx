"use client";
// Generated from icons/motion/sparkles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sparkles as SparklesStatic } from "@/registry/default/components/icons/sparkles";

export const Sparkles = /* @__PURE__ */ createAnimatedIcon(SparklesStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.82, 0.84],
        [0.46, 0, 0, 0, 1.02, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [20, 4],
      run: [
        [0, 0, 0, -90],
        [0.06, 0, 0, -90],
        [0.2856, 0, 0, -104, 0.84],
        [0.5864, 0, 0, 10, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [4, 20],
      run: [
        [0],
        [0.1],
        [0.244, 0, 0, 0, 0.85, 0.85, 0],
        [0.496, 0, 0, 0, 0.82, 0.82, 0],
        [0.694, 0, 0, 0, 1.24],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  tone: [0],
});
export { Sparkles as SparklesIcon };
