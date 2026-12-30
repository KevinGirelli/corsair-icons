"use client";
// Generated from icons/motion/zodiac-sagittarius.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacSagittarius as ZodiacSagittariusStatic } from "@/registry/default/components/icons/zodiac-sagittarius";

export const ZodiacSagittarius = /* @__PURE__ */ createAnimatedIcon(ZodiacSagittariusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, 10],
        [0.32, 0, 0, -10],
        [0.48, 0, 0, 0, 0.85],
        [0.62, 0, 0, 0, 0.78],
        [0.76, 0, 0, 14, 1.2],
        [0.9, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [3, 21],
      run: [
        [0],
        [0.16, 0, 0, -4],
        [0.32, 0, 0, 4],
        [0.48, -0.9, 0.9],
        [0.62, -1.3, 1.3, 1],
        [0.76, 1.2, -1.2],
        [0.9, -0.2, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.36],
    },
  ],
});
export { ZodiacSagittarius as ZodiacSagittariusIcon };
