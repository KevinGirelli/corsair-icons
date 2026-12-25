"use client";
// Generated from icons/motion/newspaper.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Newspaper as NewspaperStatic } from "@/registry/default/components/icons/newspaper";

export const Newspaper = /* @__PURE__ */ createAnimatedIcon(NewspaperStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, -1, -3],
        [0.28, 0, 0.4, 3],
        [0.42, 0, -0.6, -2],
        [0.56, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [14, 8],
      run: [
        [0],
        [0.16],
        [0.34, 0, 0, 0, 1.18],
        [0.52, 0, 0, 0, 0.94],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [10, 12],
      run: [
        [0],
        [0.04, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.1, 1, 0],
        [0.336, 0, 0, 0, 0.16, 1],
        [0.544, 0, 0, 0, 1.12, 1],
        [0.8],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [10, 12],
      run: [
        [0],
        [0.14],
        [0.18, 0, 0, 0, 1, 1, 0],
        [0.46, 0, 0, 0, 0.1, 1, 0],
        [0.476, 0, 0, 0, 0.16, 1],
        [0.684, 0, 0, 0, 1.12, 1],
        [0.94],
        [1],
      ],
      easing: ["linear", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Newspaper as NewspaperIcon };
