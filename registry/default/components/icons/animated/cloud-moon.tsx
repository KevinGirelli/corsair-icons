"use client";
// Generated from icons/motion/cloud-moon.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudMoon as CloudMoonStatic } from "@/registry/default/components/icons/cloud-moon";

export const CloudMoon = /* @__PURE__ */ createAnimatedIcon(CloudMoonStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [16, 9],
      run: [
        [0],
        [0.15, 0, 0, -6],
        [0.32, 0, 0, 3],
        [0.48, 0, 0, -10],
        [0.64, 0, 0, 4],
        [0.8, 0, 0, -14, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [8, 17],
      run: [
        [0],
        [0.15, -0.5, 0.2],
        [0.32, -0.2],
        [0.48, -0.9, 0.4],
        [0.64, -0.8],
        [0.8, -1.6, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CloudMoon as CloudMoonIcon };
