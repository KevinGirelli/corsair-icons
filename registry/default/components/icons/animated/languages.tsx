"use client";
// Generated from icons/motion/languages.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Languages as LanguagesStatic } from "@/registry/default/components/icons/languages";

export const Languages = /* @__PURE__ */ createAnimatedIcon(LanguagesStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [8, 14],
      run: [
        [0],
        [0.14, 0, 0, -8],
        [0.36, 0, 0, -8],
        [0.46, 0, 0, -12],
        [0.6],
        [0.72, 0, -1.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [4, 5],
      origin: [17, 22],
      run: [
        [0],
        [0.18],
        [0.32, 0, 0, 10],
        [0.44, 0, 0, 10],
        [0.6, 0, 0, -10],
        [0.7],
        [0.81, 0, -1.8],
        [1],
      ],
      easing: ["linear", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Languages as LanguagesIcon };
