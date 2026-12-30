"use client";
// Generated from icons/motion/georgian-lari.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GeorgianLari as GeorgianLariStatic } from "@/registry/default/components/icons/georgian-lari";

export const GeorgianLari = /* @__PURE__ */ createAnimatedIcon(GeorgianLariStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [9, 12],
      run: [
        [0],
        [0.12, 0, -1.2],
        [0.24, 0, 0.2],
        [0.36, 0, -1.4],
        [0.48, 0, 0.2],
        [0.66, 0, -1.6, 0, 1, 1.05],
        [0.84, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [13, 12],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.24, 0, -1.2],
        [0.36, 0, 0.3],
        [0.48, 0, -1.5],
        [0.66, 0, -1.6, 0, 1, 1.05],
        [0.84, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.24, 0, 0, 2],
        [0.36, 0, 0, -3],
        [0.48, 0, 0, 4],
        [0.66, 0, 0, -6.5],
        [0.84, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { GeorgianLari as GeorgianLariIcon };
