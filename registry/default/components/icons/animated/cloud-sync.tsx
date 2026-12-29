"use client";
// Generated from icons/motion/cloud-sync.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudSync as CloudSyncStatic } from "@/registry/default/components/icons/cloud-sync";

export const CloudSync = /* @__PURE__ */ createAnimatedIcon(CloudSyncStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4],
      origin: [12, 16],
      run: [
        [0, 0, 0, -180],
        [0.1, 0, 0, -160],
        [0.2, 0, 0, -180],
        [0.32, 0, 0, -148],
        [0.43, 0, 0, -172, 0.8],
        [0.68, 0, 0, 8, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [12, 9],
      run: [
        [0],
        [0.1, 0, -0.7],
        [0.2, 0, 0.3],
        [0.32, 0, -1],
        [0.43, 0, -0.4],
        [0.56, 0, -1.8, 0, 1.05, 1.02],
        [0.72, 0, -1.4, 0, 1.04, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { CloudSync as CloudSyncIcon };
