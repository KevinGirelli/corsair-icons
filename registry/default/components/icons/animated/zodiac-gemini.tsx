"use client";
// Generated from icons/motion/zodiac-gemini.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZodiacGemini as ZodiacGeminiStatic } from "@/registry/default/components/icons/zodiac-gemini";

export const ZodiacGemini = /* @__PURE__ */ createAnimatedIcon(ZodiacGeminiStatic, {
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
        [0.15, 0.9],
        [0.3, -0.6],
        [0.45, 1.1],
        [0.6, -0.9],
        [0.78, 0.4],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [3],
      origin: [8, 12],
      run: [
        [0],
        [0.15, 0.9],
        [0.3, 0.6],
        [0.45, -1.1],
        [0.6, 0.9],
        [0.78, -0.4],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -5],
        [0.3, 0, 0, 5],
        [0.45, 0, 0, -6],
        [0.6, 0, 0, 6],
        [0.78, 0, 0, 0, 1.05],
        [0.91],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { ZodiacGemini as ZodiacGeminiIcon };
