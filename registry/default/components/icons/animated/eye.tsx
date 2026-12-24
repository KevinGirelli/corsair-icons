"use client";
// Generated from icons/motion/eye.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Eye as EyeStatic } from "@/registry/default/components/icons/eye";

export const Eye = /* @__PURE__ */ createAnimatedIcon(EyeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.2, -2.6],
        [0.28, -2.6],
        [0.5, 2.4],
        [0.6, 1.6, 0, 0, 1, 0.8],
        [0.61, 1.6, 0, 0, 1, 0.8, 0],
        [0.72, 0, 0, 0, 1, 0.8, 0],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "steps(1, end)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
    {
      parts: [0],
      origin: [12, 13],
      run: [
        [0],
        [0.5],
        [0.6, 0, 0, 0, 1, 0.8],
        [0.61, 0, 0, 0, 1, 0.8, 0],
        [0.72, 0, 0, 0, 1, 0.8, 0],
        [0.73, 0, 0, 0, 1, 0.8],
        [1],
      ],
      easing: ["", "", "steps(1, end)", "", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
    {
      parts: [2],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.6, 0, 0, 0, 1, 1, 0],
        [0.61],
        [0.72],
        [0.73, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "steps(1, end)", "", "steps(1, end)", ""],
    },
  ],
  still: ["filled"],
  tone: [0],
  add: [
    [
      "path",
      { d: "M2.6 12.4q9.4 6.2 18.8 0", opacity: "0" },
    ],
  ],
});
export { Eye as EyeIcon };
