"use client";
// Generated from icons/motion/eraser.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Eraser as EraserStatic } from "@/registry/default/components/icons/eraser";

export const Eraser = /* @__PURE__ */ createAnimatedIcon(EraserStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3, 1],
      origin: [10, 21],
      run: [
        [0],
        [0.18, 2.6],
        [0.36, 0.2],
        [0.54, 2.6],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [8, 21],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.78, 1],
        [0.36, 0, 0, 0, 0.78, 1],
        [0.54, 0, 0, 0, 0.6, 1],
        [0.66, 0, 0, 0, 0.6, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "", "", 0.7],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    [
      "path",
      { d: "M21 21H8", opacity: "0" },
    ],
    [
      "path",
      { d: "M8 21a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21", opacity: "0" },
    ],
  ],
});
export { Eraser as EraserIcon };
