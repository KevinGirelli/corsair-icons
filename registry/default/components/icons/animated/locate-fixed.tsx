"use client";
// Generated from icons/motion/locate-fixed.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LocateFixed as LocateFixedStatic } from "@/registry/default/components/icons/locate-fixed";

export const LocateFixed = /* @__PURE__ */ createAnimatedIcon(LocateFixedStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 20],
        [0.24, 0, 0, 16],
        [0.4, 0, 0, 42],
        [0.5, 0, 0, 40],
        [0.66, 0, 0, -10],
        [0.84, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.94],
        [0.4, 0, 0, 0, 0.9],
        [0.48, 0, 0, 0, 1.09],
        [0.55, 0, 0, 0, 0.95],
        [0.64, 0, 0, 0, 1.09],
        [0.78, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { LocateFixed as LocateFixedIcon };
