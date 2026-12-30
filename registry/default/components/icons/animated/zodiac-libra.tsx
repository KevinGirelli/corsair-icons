"use client";
// Generated from icons/motion/zodiac-libra.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacLibra as ZodiacLibraStatic } from "@/registry/default/components/icons/zodiac-libra";

export const ZodiacLibra = /* @__PURE__ */ createAnimatedIcon(ZodiacLibraStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.15, 0, 0, -7],
        [0.3, 0, 0, 6],
        [0.45, 0, 0, -6],
        [0.59, 0, 0, 4],
        [0.76, 0, 0, -2],
        [0.9, 0, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [0],
      origin: [12, 16],
      run: [
        [0],
        [0.45],
        [0.59, 0, -0.4],
        [0.76, 0, -1.6, 0, 1.05],
        [0.9, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.59],
        [0.76, 0, 0, 0, 0.82, 1],
        [0.9, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
  ],
});
export { ZodiacLibra as ZodiacLibraIcon };
