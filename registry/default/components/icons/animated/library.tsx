"use client";
// Generated from icons/motion/library.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Library as LibraryStatic } from "@/registry/default/components/icons/library";

export const Library = /* @__PURE__ */ createAnimatedIcon(LibraryStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [4, 20],
      run: [
        [0],
        [0.18, 0, 0, 6],
        [0.44, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [8, 20],
      run: [
        [0],
        [0.08],
        [0.28, 0, 0, 6],
        [0.54, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.16],
        [0.38, 0, 0, 6],
        [0.62, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [20, 20],
      run: [
        [0],
        [0.18],
        [0.42, 0, 0, 6],
        [0.66, 0, 0, -1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Library as LibraryIcon };
