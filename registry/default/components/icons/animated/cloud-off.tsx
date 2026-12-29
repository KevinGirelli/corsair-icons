"use client";
// Generated from icons/motion/cloud-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudOff as CloudOffStatic } from "@/registry/default/components/icons/cloud-off";

export const CloudOff = /* @__PURE__ */ createAnimatedIcon(CloudOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 1.2, 0, 5],
        [0.23, -0.4, 0, -1],
        [0.35, -1.2, 0, -5],
        [0.47, 0, 0.4],
        [0.6],
        [0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [16.5, 10],
      run: [
        [0],
        [0.11, 1.357, 0.4, 5],
        [0.23, -0.436, -0.078, -1],
        [0.35, -1.391, -0.385, -5],
        [0.47, 0, 0.4],
        [0.6, 1.2, -1.2, 8],
        [0.75, 0.3, -1, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 1.2, 0, 5],
        [0.23, -0.4, 0, -1],
        [0.35, -1.2, 0, -5],
        [0.47, 0, 0.4],
        [0.6, -1.1, -1.1],
        [0.75, 0.5, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { CloudOff as CloudOffIcon };
