"use client";
// Generated from icons/motion/zodiac-capricorn.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacCapricorn as ZodiacCapricornStatic } from "@/registry/default/components/icons/zodiac-capricorn";

export const ZodiacCapricorn = /* @__PURE__ */ createAnimatedIcon(ZodiacCapricornStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [14, 17],
      run: [
        [0],
        [0.14, 0, 0, -10],
        [0.28, 0, 0, 10],
        [0.42, 0, 0, -13],
        [0.56, 0, 0, 13],
        [0.74, 0, 0, -16],
        [0.89, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, -1.1, -3],
        [0.28, 0, 0.2, 2],
        [0.42, 0, -1.3, -4],
        [0.56, 0, 0.2, 3],
        [0.74, 0, -0.6, 7],
        [0.89, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacCapricorn as ZodiacCapricornIcon };
