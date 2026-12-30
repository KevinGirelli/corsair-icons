"use client";
// Generated from icons/motion/cloud-moon-rain.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudMoonRain as CloudMoonRainStatic } from "@/registry/default/components/icons/cloud-moon-rain";

export const CloudMoonRain = /* @__PURE__ */ createAnimatedIcon(CloudMoonRainStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [7, 20],
      run: [
        [0],
        [0.13, 0, 1.6, 0, 1, 1, 0],
        [0.14, 0, -0.8, 0, 1, 1, 0],
        [0.3],
        [0.7, 0, 1.6, 0, 1, 1, 0],
        [0.71, 0, -0.8, 0, 1, 1, 0],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
    {
      parts: [0],
      origin: [11, 21],
      run: [
        [0],
        [0.25],
        [0.4, 0, 1.6, 0, 1, 1, 0],
        [0.41, 0, -0.8, 0, 1, 1, 0],
        [0.57],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)"],
    },
    {
      parts: [1],
      origin: [16, 9],
      run: [
        [0],
        [0.13, 0, 0, 3],
        [0.4, 0, 0, -8],
        [0.57, 0, 0, -3],
        [0.7, 0, 0, 4],
        [0.87, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [8, 21.5],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.01, 0.97],
        [0.3],
        [0.4, -0.3, 0, 0, 1.01, 0.95],
        [0.57],
        [0.7, -0.3, 0, 0, 1.02, 0.91],
        [0.87],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CloudMoonRain as CloudMoonRainIcon };
