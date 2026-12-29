"use client";
// Generated from icons/motion/cloud-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudCheck as CloudCheckStatic } from "@/registry/default/components/icons/cloud-check";

export const CloudCheck = /* @__PURE__ */ createAnimatedIcon(CloudCheckStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [11.5, 20.5],
      run: [
        [0],
        [0.13, 0, 1.7, 6],
        [0.24, 0, -0.8, -6],
        [0.4, 0, 2, 6],
        [0.51, 0, 2.1, -8],
        [0.61, 0, 2.1, 8],
        [0.75, 0, -0.8, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 9],
      run: [
        [0],
        [0.1],
        [0.18, 0, 1, 0, 1.03, 0.94],
        [0.3, 0, -0.6],
        [0.6],
        [0.76, 0, -1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
  ],
});
export { CloudCheck as CloudCheckIcon };
