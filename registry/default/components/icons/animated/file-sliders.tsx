"use client";
// Generated from icons/motion/file-sliders.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileSliders as FileSlidersStatic } from "@/registry/default/components/icons/file-sliders";

export const FileSliders = /* @__PURE__ */ createAnimatedIcon(FileSlidersStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.24, 3.1],
        [0.36, 3.1],
        [0.6, -1.5],
        [0.78, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.24, 2],
        [0.36, 2],
        [0.6, -3.8],
        [0.78, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.26, 0, 0, 0, 0.96, 1.08],
        [0.38, 0, 0, 0, 0.96, 1.08],
        [0.62, 0, 0, 0, 1.05, 0.97],
        [0.8, 0, 0, 0, 0.99, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { FileSliders as FileSlidersIcon };
