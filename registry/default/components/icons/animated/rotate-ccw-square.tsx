"use client";
// Generated from icons/motion/rotate-ccw-square.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RotateCcwSquare as RotateCcwSquareStatic } from "@/registry/default/components/icons/rotate-ccw-square";

export const RotateCcwSquare = /* @__PURE__ */ createAnimatedIcon(RotateCcwSquareStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      origin: [4, 20],
      run: [
        [0],
        [0.12],
        [0.34, 0, 0, -10],
        [0.44, 0, 0, -8],
        [0.54, 0, 0, -11],
        [0.68, 0, 0, 0, 1.04, 0.93],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.36],
    },
    {
      parts: [0, 1],
      run: [
        [0],
        [0.1, 1.6],
        [0.24, -0.6],
        [0.54, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
  ],
});
export { RotateCcwSquare as RotateCcwSquareIcon };
