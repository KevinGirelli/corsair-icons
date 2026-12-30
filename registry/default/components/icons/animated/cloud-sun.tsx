"use client";
// Generated from icons/motion/cloud-sun.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudSun as CloudSunStatic } from "@/registry/default/components/icons/cloud-sun";

export const CloudSun = /* @__PURE__ */ createAnimatedIcon(CloudSunStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [5],
      origin: [8, 17],
      run: [
        [0],
        [0.15, 0.6, 0.1],
        [0.3, -1],
        [0.45, 0.8, 0.1],
        [0.6, 0.5],
        [0.79, -2, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 1, 2, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0.5, -0.5, 0, 1, 1, 0.4],
        [0.3, 0, 0, 0, 1.04],
        [0.45, 0.8, -0.7, 0, 1, 1, 0.35],
        [0.6, 0.6, -0.5, 0, 1, 1, 0.4],
        [0.79, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0.5, -0.5],
        [0.3],
        [0.45, 0.8, -0.7],
        [0.6, 0.6, -0.5],
        [0.79, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CloudSun as CloudSunIcon };
