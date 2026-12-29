"use client";
// Generated from icons/motion/venus-and-mars.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VenusAndMars as VenusAndMarsStatic } from "@/registry/default/components/icons/venus-and-mars";

export const VenusAndMars = /* @__PURE__ */ createAnimatedIcon(VenusAndMarsStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 4],
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, -0.9, -6],
        [0.24, 0, 0.5],
        [0.36, 0, -1, 5],
        [0.5, 0, 1.2, 0, 1.05, 0.92],
        [0.66, 0, -1, 0, 0.98, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 11],
      run: [
        [0],
        [0.12, -1.15, -0.84, -9],
        [0.24, 0, 0.5, 6],
        [0.36, 0.959, -0.958, -2],
        [0.5, 0, 2.08, 10, 1.05, 0.92],
        [0.66, 0, -1.22, -4, 0.98, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { VenusAndMars as VenusAndMarsIcon };
