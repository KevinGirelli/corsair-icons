"use client";
// Generated from icons/motion/cloud-fog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudFog as CloudFogStatic } from "@/registry/default/components/icons/cloud-fog";

export const CloudFog = /* @__PURE__ */ createAnimatedIcon(CloudFogStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [11.5, 17],
      run: [
        [0],
        [0.15, 0, 0, 0, 0.85, 1, 0.4],
        [0.31, 0.4],
        [0.47, 0.4, 0, 0, 0.8, 1, 0.5],
        [0.62, 0.2],
        [0.79, 0, 0, 0, 0.75, 1, 0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [13, 21],
      run: [
        [0],
        [0.15, 1],
        [0.31, 2.2, 0, 0, 1, 1, 0.4],
        [0.47, -0.5],
        [0.62, -2, 0, 0, 1, 1, 0.5],
        [0.79, 1.4, 0, 0, 1, 1, 0.35],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.31, 0.5],
        [0.62, -0.6],
        [0.79, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CloudFog as CloudFogIcon };
