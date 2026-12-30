"use client";
// Generated from icons/motion/cloud-lightning.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudLightning as CloudLightningStatic } from "@/registry/default/components/icons/cloud-lightning";

export const CloudLightning = /* @__PURE__ */ createAnimatedIcon(CloudLightningStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 17],
      run: [
        [0],
        [0.08, 0, 0, 0, 0.92, 0.92, 0.3],
        [0.13, 0, 0, 0, 1.08],
        [0.34, 0, 0, 0, 0.9, 0.9, 0.3],
        [0.4, 0, 0, 0, 1.1],
        [0.62, 0, -0.6, 0, 0.9, 0.9, 0.25],
        [0.68, 0, 0.6, 0, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.13],
        [0.24, 0, 0, 0, 1.01, 0.98],
        [0.4],
        [0.52, 0, 0, 0, 1.02, 0.97],
        [0.7],
        [0.8, 0, 0, 0, 1.04, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.68],
        [0.74, -1, 0, -1.5],
        [0.81, 1, 0, 1.5],
        [0.89, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CloudLightning as CloudLightningIcon };
