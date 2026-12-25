"use client";
// Generated from icons/motion/rotate-ccw-key.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RotateCcwKey as RotateCcwKeyStatic } from "@/registry/default/components/icons/rotate-ccw-key";

export const RotateCcwKey = /* @__PURE__ */ createAnimatedIcon(RotateCcwKeyStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 4],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 42],
        [0.48, 0, 0, 38],
        [0.6, 0, 0, -14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.14],
        [0.22, 0, 0, 5],
        [0.29, 0, 0, -4],
        [0.36, 0, 0, 6],
        [0.45, 0, 0, 6],
        [0.62, 0, 0, -24],
        [1],
      ],
      easing: ["linear", "", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { RotateCcwKey as RotateCcwKeyIcon };
