"use client";
// Generated from icons/motion/regex.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Regex as RegexStatic } from "@/registry/default/components/icons/regex";

export const Regex = /* @__PURE__ */ createAnimatedIcon(RegexStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [6, 18],
      run: [
        [0],
        [0.11, 0, -1.4, -12],
        [0.21, 0, 0.8, 10],
        [0.31, 0, -1.2, -10],
        [0.44, 0, 0, 0, 1.04, 0.9],
        [0.55, 0, 0, 0, 1.06, 0.86],
        [0.69, -1.4, 0.6, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0, 1, 2],
      origin: [17, 8],
      run: [
        [0],
        [0.24],
        [0.36, 0, 0, 0, 0.82],
        [0.45, 0, 0, 7, 0.92],
        [0.56, 0, 0, -6, 0.8],
        [0.69, 0.7, -0.6, 20, 1.15],
        [0.83, 0, 0, -5, 0.97],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Regex as RegexIcon };
