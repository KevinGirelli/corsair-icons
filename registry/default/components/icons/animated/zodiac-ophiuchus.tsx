"use client";
// Generated from icons/motion/zodiac-ophiuchus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacOphiuchus as ZodiacOphiuchusStatic } from "@/registry/default/components/icons/zodiac-ophiuchus";

export const ZodiacOphiuchus = /* @__PURE__ */ createAnimatedIcon(ZodiacOphiuchusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 10],
      run: [
        [0],
        [0.14, -1.3],
        [0.29, 1.2, 0, 3],
        [0.44, -1.5, 0, -5],
        [0.59, 1.4, 0, 5],
        [0.77, 0, 0, -13],
        [0.9, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.29, 0, 0, 0, 1.03, 0.97],
        [0.44],
        [0.59, 0, 0, 0, 1.05, 0.92],
        [0.77, 0, 0, 0, 0.95, 1.05],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.44, 0, 0, 3],
        [0.59, 0, 0, -3],
        [0.77, 0, 0, 6],
        [0.9, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { ZodiacOphiuchus as ZodiacOphiuchusIcon };
