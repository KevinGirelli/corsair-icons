"use client";
// Generated from icons/motion/zodiac-pisces.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacPisces as ZodiacPiscesStatic } from "@/registry/default/components/icons/zodiac-pisces";

export const ZodiacPisces = /* @__PURE__ */ createAnimatedIcon(ZodiacPiscesStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16, 12],
      run: [
        [0],
        [0.14, 1.2],
        [0.28, -0.6],
        [0.42, 1.5],
        [0.56, -0.8],
        [0.74, -1.3],
        [0.89, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [2],
      origin: [8, 12],
      run: [
        [0],
        [0.14, 0.6],
        [0.28, -1.2],
        [0.42, 0.8],
        [0.56, -1.5],
        [0.74, 1.3],
        [0.89, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0.8, 0, 2],
        [0.28, -0.8, 0, -2],
        [0.42, 1, 0, 5],
        [0.56, -1, 0, -6],
        [0.74],
        [0.89],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacPisces as ZodiacPiscesIcon };
