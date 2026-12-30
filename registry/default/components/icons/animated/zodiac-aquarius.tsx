"use client";
// Generated from icons/motion/zodiac-aquarius.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacAquarius as ZodiacAquariusStatic } from "@/registry/default/components/icons/zodiac-aquarius";

export const ZodiacAquarius = /* @__PURE__ */ createAnimatedIcon(ZodiacAquariusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 8],
      run: [
        [0],
        [0.14, 1.2],
        [0.29, -1.1],
        [0.44, 1.4, -0.4],
        [0.59, -1.3],
        [0.77, 0, -1.2],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.14, -1.1],
        [0.29, 1.2],
        [0.44, -1.4, 0.4],
        [0.59, 1.3],
        [0.77, 0, 1],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacAquarius as ZodiacAquariusIcon };
