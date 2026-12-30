"use client";
// Generated from icons/motion/cloud.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cloud as CloudStatic } from "@/registry/default/components/icons/cloud";

export const Cloud = /* @__PURE__ */ createAnimatedIcon(CloudStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 19],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.94, 1.1],
        [0.29, 0, 0, 0, 1.07, 0.87],
        [0.44, 0, 0, -3, 0.96, 1.08],
        [0.58, 0, 0, 3, 1.04, 0.93],
        [0.74, 0, 0, 0, 1.07, 0.91],
        [0.88, 0, 0, 0, 0.98, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.14, -0.6],
        [0.29, 0.4],
        [0.44, -1],
        [0.58, -0.4],
        [0.74, 1.3],
        [0.88, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Cloud as CloudIcon };
