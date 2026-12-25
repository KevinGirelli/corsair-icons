"use client";
// Generated from icons/motion/speech.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Speech as SpeechStatic } from "@/registry/default/components/icons/speech";

export const Speech = /* @__PURE__ */ createAnimatedIcon(SpeechStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [5, 20],
      run: [
        [0],
        [0.15, 0, 0, -6],
        [0.32, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12.5],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.18, 0, 0, 0, 0.7, 0.7, 0],
        [0.38, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12.5],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.34, 0, 0, 0, 0.9, 0.9, 0],
        [0.54, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Speech as SpeechIcon };
