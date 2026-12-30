"use client";
// Generated from icons/motion/cloudy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cloudy as CloudyStatic } from "@/registry/default/components/icons/cloudy";

export const Cloudy = /* @__PURE__ */ createAnimatedIcon(CloudyStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [9, 14],
      run: [
        [0],
        [0.14, -0.8],
        [0.29, -0.5],
        [0.44, -1.5],
        [0.58, -1.1],
        [0.78, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [9, 14],
      run: [
        [0],
        [0.14, -0.8, 0, 1],
        [0.29, -0.5, 0, -5],
        [0.44, -1.5, 0, 1],
        [0.58, -1.1, 0, -7],
        [0.78, 1, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Cloudy as CloudyIcon };
