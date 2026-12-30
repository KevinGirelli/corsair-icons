"use client";
// Generated from icons/motion/apple.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Apple as AppleStatic } from "@/registry/default/components/icons/apple";

export const Apple = /* @__PURE__ */ createAnimatedIcon(AppleStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 6.5],
      run: [
        [0],
        [0.11, 0, 0, -11],
        [0.22, 0, 0, 6],
        [0.34, 0, 0, -13],
        [0.45, 0, 0, 8],
        [0.58, 0, 0, 0, 1, 0.88],
        [0.74, 0, 0, 13, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 6.5],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.98, 1],
        [0.34, 0, 0, 0, 0.97, 1],
        [0.58, 0, 0, 0, 1.04, 0.92],
        [0.74, 0, 0, 0, 0.98, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, 4],
        [0.22, 0, 0, -2],
        [0.34, 0, 0, 6],
        [0.45, 0, 0, -3.5],
        [0.58],
        [0.74, 0, -0.6, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Apple as AppleIcon };
