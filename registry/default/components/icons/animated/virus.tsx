"use client";
// Generated from icons/motion/virus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Virus as VirusStatic } from "@/registry/default/components/icons/virus";

export const Virus = /* @__PURE__ */ createAnimatedIcon(VirusStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -9, 0.97],
        [0.24, 0, 0, 5, 1.03],
        [0.38, 0, 0, -12, 0.95],
        [0.49, 0, 0, 7, 1.04],
        [0.66, 0, 0, -17, 0.92],
        [0.8, 0, 0, 10, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 5, 18],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.94],
        [0.24, 0, 0, 0, 1.06],
        [0.38, 0, 0, 0, 0.9],
        [0.49, 0, 0, 0, 1.08],
        [0.66, 0, 0, 0, 0.86],
        [0.8, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Virus as VirusIcon };
