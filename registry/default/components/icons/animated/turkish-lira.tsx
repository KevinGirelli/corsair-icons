"use client";
// Generated from icons/motion/turkish-lira.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TurkishLira as TurkishLiraStatic } from "@/registry/default/components/icons/turkish-lira";

export const TurkishLira = /* @__PURE__ */ createAnimatedIcon(TurkishLiraStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [9, 7],
      run: [
        [0],
        [0.12, 1.2, -0.6],
        [0.24, -1, 0.5],
        [0.37, 1.4, -0.7],
        [0.49, -1.2, 0.6],
        [0.68, 0, 0, -8],
        [0.85, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [9, 11.5],
      run: [
        [0],
        [0.12, -0.9, 0.45],
        [0.24, 1, -0.5],
        [0.37, -1.2, 0.6],
        [0.49, 1.3, -0.65],
        [0.68, 0, 0, -8],
        [0.85, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.24, 0, 0, -3],
        [0.37, 0, 0, 4],
        [0.49, 0, 0, -5],
        [0.68, 0, -1.2, 6],
        [0.85, 0, 0.2, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { TurkishLira as TurkishLiraIcon };
