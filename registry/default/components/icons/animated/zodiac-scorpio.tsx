"use client";
// Generated from icons/motion/zodiac-scorpio.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacScorpio as ZodiacScorpioStatic } from "@/registry/default/components/icons/zodiac-scorpio";

export const ZodiacScorpio = /* @__PURE__ */ createAnimatedIcon(ZodiacScorpioStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [22, 19],
      run: [
        [0],
        [0.14, 0, 0, 14],
        [0.28, 0, 0, -10],
        [0.42, 0, 0, 18],
        [0.56, 0, 0, -12],
        [0.74, 0, 0, 25],
        [0.89, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [5, 19],
      run: [
        [0],
        [0.14, 0, 0, -5],
        [0.28, 0, 0, 3],
        [0.42, 0, 0, -7],
        [0.56, 0, 0, 3],
        [0.74, 0, -1.2, -2],
        [0.89, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacScorpio as ZodiacScorpioIcon };
