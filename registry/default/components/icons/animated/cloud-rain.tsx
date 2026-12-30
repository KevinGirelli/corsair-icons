"use client";
// Generated from icons/motion/cloud-rain.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudRain as CloudRainStatic } from "@/registry/default/components/icons/cloud-rain";

export const CloudRain = /* @__PURE__ */ createAnimatedIcon(CloudRainStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [8, 17],
      run: [
        [0],
        [0.12, 0, 3, 0, 1, 1, 0],
        [0.13, 0, -2, 0, 1, 1, 0],
        [0.32],
        [0.58, 0, 3, 0, 1, 1, 0],
        [0.59, 0, -2, 0, 1, 1, 0],
        [0.78],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
    {
      parts: [3],
      origin: [12, 19],
      run: [
        [0],
        [0.06],
        [0.19, 0, 2.6, 0, 1, 1, 0],
        [0.2, 0, -2, 0, 1, 1, 0],
        [0.39],
        [0.65, 0, 2.6, 0, 1, 1, 0],
        [0.66, 0, -2, 0, 1, 1, 0],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
    {
      parts: [1],
      origin: [16, 17],
      run: [
        [0],
        [0.12],
        [0.26, 0, 3, 0, 1, 1, 0],
        [0.27, 0, -2, 0, 1, 1, 0],
        [0.46],
        [0.72, 0, 3, 0, 1, 1, 0],
        [0.73, 0, -2, 0, 1, 1, 0],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.19, 0, 0, 0, 1.03, 0.95],
        [0.39, 0, 0, 0, 0.99, 1.01],
        [0.65, 0, 0, 0, 1.05, 0.92],
        [0.85, 0, 0, 0, 0.99, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CloudRain as CloudRainIcon };
