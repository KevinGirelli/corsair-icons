"use client";
// Generated from icons/motion/square-library.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareLibrary as SquareLibraryStatic } from "@/registry/default/components/icons/square-library";

export const SquareLibrary = /* @__PURE__ */ createAnimatedIcon(SquareLibraryStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.2, 0, -1.1],
        [0.46, 0, -1.1],
        [0.62, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [7, 17],
      run: [
        [0],
        [0.12],
        [0.32, 0, 0, 6],
        [0.48, 0, 0, 5],
        [0.66, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [3],
      origin: [17, 17],
      run: [
        [0],
        [0.16],
        [0.36, 0, 0, -6],
        [0.5, 0, 0, -5],
        [0.68, 0, 0, 2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { SquareLibrary as SquareLibraryIcon };
