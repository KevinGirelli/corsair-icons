"use client";
// Generated from icons/motion/option.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Option as OptionStatic } from "@/registry/default/components/icons/option";

export const Option = /* @__PURE__ */ createAnimatedIcon(OptionStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [21, 3],
      run: [
        [0],
        [0.14, 0, 0, -12],
        [0.28, 0, 0, 4],
        [0.42, 0, 0, -20],
        [0.56, 0, 0, 6],
        [0.75, -1.2],
        [0.9, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.28, 0, 0, -4],
        [0.42, 0, 0, 5],
        [0.56, 0, 0, -5],
        [0.75, -0.6, 0, -7],
        [0.9, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.42],
        [0.56, 0, -1.1],
        [0.75, 0, 0, 0, 1.04, 0.93],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.36],
    },
  ],
});
export { Option as OptionIcon };
