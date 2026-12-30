"use client";
// Generated from icons/motion/badge-pound-sterling.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BadgePoundSterling as BadgePoundSterlingStatic } from "@/registry/default/components/icons/badge-pound-sterling";

export const BadgePoundSterling = /* @__PURE__ */ createAnimatedIcon(BadgePoundSterlingStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3],
      origin: [12, 16],
      run: [
        [0],
        [0.14, 0, 0.4],
        [0.27, 0, -0.4],
        [0.4, 0, 0.3],
        [0.54, 0, -0.4],
        [0.72, 0, 0.4, 0, 1.04, 0.87],
        [0.88, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21.5],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03, 0.94],
        [0.27, 0, 0, 0, 0.98, 1.02],
        [0.4, 0, 0, 0, 1.02, 0.95],
        [0.54, 0, 0, 0, 0.98, 1.03],
        [0.72, 0, 0, 0, 1.04, 0.9],
        [0.88, 0, 0, 0, 0.99, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21.5],
      run: [
        [0],
        [0.14, 0, 0, 6],
        [0.27, 0, 0, -5],
        [0.4, 0, 0, 4],
        [0.54, 0, 0, -3],
        [0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { BadgePoundSterling as BadgePoundSterlingIcon };
