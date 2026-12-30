"use client";
// Generated from icons/motion/cloud-snow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudSnow as CloudSnowStatic } from "@/registry/default/components/icons/cloud-snow";

export const CloudSnow = /* @__PURE__ */ createAnimatedIcon(CloudSnowStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [8, 17],
      run: [
        [0],
        [0.18, 0.4, 0.8],
        [0.36, -0.3, 1.5, 0, 1, 1, 0.4],
        [0.54, -0.3, -0.8, 0, 1, 1, 0.4],
        [0.76, 0.2, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3, 4],
      origin: [12, 19],
      run: [
        [0],
        [0.12, -0.3, 0.3],
        [0.28, -0.4, 0.8],
        [0.46, 0.3, 1.4, 0, 1, 1, 0.4],
        [0.64, 0.3, -0.8, 0, 1, 1, 0.4],
        [0.84, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [5, 6],
      origin: [16, 17],
      run: [
        [0],
        [0.1],
        [0.26, 0.4, 0.7],
        [0.42, -0.2, 1.4, 0, 1, 1, 0.4],
        [0.6, -0.3, -0.7, 0, 1, 1, 0.4],
        [0.8, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 10],
      run: [
        [0],
        [0.2, 0.7],
        [0.44, -1],
        [0.68, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CloudSnow as CloudSnowIcon };
