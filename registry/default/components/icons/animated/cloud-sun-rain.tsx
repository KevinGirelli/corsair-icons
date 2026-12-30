"use client";
// Generated from icons/motion/cloud-sun-rain.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudSunRain as CloudSunRainStatic } from "@/registry/default/components/icons/cloud-sun-rain";

export const CloudSunRain = /* @__PURE__ */ createAnimatedIcon(CloudSunRainStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 10],
        [0.34, 0, 0, -4],
        [0.54, 0, 0, 14],
        [0.72, 0, 0, 0, 1.1],
        [0.88, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [7],
      origin: [7, 20],
      run: [
        [0],
        [0.2],
        [0.32, 0, 1.5, 0, 1, 1, 0],
        [0.33, 0, -0.7, 0, 1, 1, 0],
        [0.48],
        [0.8, 0, 0, 0, 1, 1, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [6],
      origin: [11, 21],
      run: [
        [0],
        [0.38],
        [0.52, 0, 1.5, 0, 1, 1, 0],
        [0.53, 0, -0.7, 0, 1, 1, 0],
        [0.68],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
    {
      parts: [5],
      origin: [8, 21.5],
      run: [
        [0],
        [0.32, -0.3, 0, 0, 1.01, 0.97],
        [0.48],
        [0.54, -0.4, 0, 0, 1.02, 0.95],
        [0.72, 0, 0, 0, 1.02, 0.91],
        [0.88, 0.1, 0, 0, 1, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CloudSunRain as CloudSunRainIcon };
