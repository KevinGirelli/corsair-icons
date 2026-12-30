"use client";
// Generated from icons/motion/zodiac-aries.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacAries as ZodiacAriesStatic } from "@/registry/default/components/icons/zodiac-aries";

export const ZodiacAries = /* @__PURE__ */ createAnimatedIcon(ZodiacAriesStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 7.5],
      run: [
        [0],
        [0.14, 0, 0, -8],
        [0.3, 0, 0, 5],
        [0.44, 0, 0, -10],
        [0.6, 0, 0, 6],
        [0.76, 0, 0, -6],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0.6, -6],
        [0.3, 0, -0.8, 7],
        [0.44, 0, 0.7, -7.5],
        [0.6, 0, -1, 8],
        [0.76, 0, 0, -3],
        [0.9, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacAries as ZodiacAriesIcon };
