"use client";
// Generated from icons/motion/library-big.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LibraryBig as LibraryBigStatic } from "@/registry/default/components/icons/library-big";

export const LibraryBig = /* @__PURE__ */ createAnimatedIcon(LibraryBigStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [18, 20],
      run: [
        [0],
        [0.24, 0, 0, 6],
        [0.34, 0, 0, 6],
        [0.5],
        [0.62, 0, 0, 1.8],
        [0.74],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [3, 21],
      run: [
        [0],
        [0.46],
        [0.58, -1.1, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { LibraryBig as LibraryBigIcon };
