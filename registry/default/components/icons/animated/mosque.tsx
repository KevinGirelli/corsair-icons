"use client";
// Generated from icons/motion/mosque.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mosque as MosqueStatic } from "@/registry/default/components/icons/mosque";

export const Mosque = /* @__PURE__ */ createAnimatedIcon(MosqueStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [14, 5],
      run: [
        [0],
        [0.13, 0, 0, -10],
        [0.26, 0, 0, 10, 0.93],
        [0.4, 0, 0.2, 14, 0.88],
        [0.51, 0, 0.25, 12, 0.86],
        [0.67, 0, -0.75, -12, 1.12],
        [0.84, 0, 0.05, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [14, 13],
      run: [
        [0],
        [0.26],
        [0.4, 0, 0, 0, 1, 0.98],
        [0.51, 0, 0, 0, 1, 0.97],
        [0.67, 0, 0, 0, 1, 1.08],
        [0.84, 0, 0, 0, 1, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [4],
      origin: [5, 9],
      run: [
        [0],
        [0.14, 0, -0.7],
        [0.27, 0, 0.1],
        [0.44, 0, 0.15],
        [0.64, 0, -1.2],
        [0.82, 0, 0.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0, -0.6],
        [0.28, 0, 0, 0.8],
        [0.52, 0, 0, 0, 1.01, 0.98],
        [0.67, 0, -1],
        [0.84, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Mosque as MosqueIcon };
