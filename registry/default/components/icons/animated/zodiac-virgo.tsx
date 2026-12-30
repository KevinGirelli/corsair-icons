"use client";
// Generated from icons/motion/zodiac-virgo.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacVirgo as ZodiacVirgoStatic } from "@/registry/default/components/icons/zodiac-virgo";

export const ZodiacVirgo = /* @__PURE__ */ createAnimatedIcon(ZodiacVirgoStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [6, 6],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.82],
        [0.28],
        [0.6],
        [0.76, 0, 0, 0, 1, 1.06],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      parts: [3],
      origin: [11, 5.5],
      run: [
        [0],
        [0.14],
        [0.28, 0, 0, 0, 1, 0.8],
        [0.42],
        [0.6],
        [0.76, 0, 0, 0, 1, 1.06],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, -3],
        [0.28, 0, 0, 2],
        [0.42, 0, 0, -2],
        [0.6, 0, 0, 1, 0.94],
        [0.76, 0, 0, -6, 1.04],
        [0.9, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacVirgo as ZodiacVirgoIcon };
