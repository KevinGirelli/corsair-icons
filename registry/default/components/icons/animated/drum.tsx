"use client";
// Generated from icons/motion/drum.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Drum as DrumStatic } from "@/registry/default/components/icons/drum";

export const Drum = /* @__PURE__ */ createAnimatedIcon(DrumStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 2],
      run: [
        [0],
        [0.14, 0, 0, -12],
        [0.28, 0, 0, 5],
        [0.42],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [22, 2],
      run: [
        [0],
        [0.24],
        [0.4, 0, 0, 12],
        [0.54, 0, 0, -5],
        [0.7, 0, 0, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3, 4, 5, 6],
      origin: [12, 22],
      run: [
        [0],
        [0.24],
        [0.34, 0, 0, 0, 1.02, 0.92],
        [0.46, 0, 0, 0, 0.99, 1.01],
        [0.5],
        [0.6, 0, 0, 0, 1.02, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Drum as DrumIcon };
