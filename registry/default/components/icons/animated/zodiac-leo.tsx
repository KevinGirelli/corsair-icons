"use client";
// Generated from icons/motion/zodiac-leo.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacLeo as ZodiacLeoStatic } from "@/registry/default/components/icons/zodiac-leo";

export const ZodiacLeo = /* @__PURE__ */ createAnimatedIcon(ZodiacLeoStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 16],
      run: [
        [0],
        [0.13, 0, 0, -3],
        [0.26, 0, 0, 8],
        [0.39, 0, 0, -3.5],
        [0.52, 0, 0, 10],
        [0.7, 0, 0, 2],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [10, 16],
      run: [
        [0],
        [0.26, 0, 0, 8],
        [0.39, 0, 0, -8],
        [0.52, 0, 0, 10],
        [0.7, 0, 0, -14],
        [0.87, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, -4],
        [0.26, 0, 0, 2],
        [0.39, 0, 0, -6.5],
        [0.52, 0, 0, 3],
        [0.7, 0, 0, 0, 1.04],
        [0.87, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacLeo as ZodiacLeoIcon };
