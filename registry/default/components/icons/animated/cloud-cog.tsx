"use client";
// Generated from icons/motion/cloud-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CloudCog as CloudCogStatic } from "@/registry/default/components/icons/cloud-cog";

export const CloudCog = /* @__PURE__ */ createAnimatedIcon(CloudCogStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 7, 8],
      origin: [12, 17],
      run: [
        [0, 0, 0, -180],
        [0.14, 0, 0, -190],
        [0.42, 0, 0, -90],
        [0.72, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.5, 0, 0.7, 0.6)", "cubic-bezier(0.3, 0.5, 0.4, 1)", 0.7],
    },
    {
      parts: [6],
      origin: [12, 10],
      run: [
        [0],
        [0.16, 0, 0, 0, 0.93],
        [0.32, 0, 0, -4, 0.98],
        [0.46, 0, 0, 4, 1.03],
        [0.6, 0, 0, -3, 1.06],
        [0.74, 0, 0, 0, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.7],
    },
  ],
});
export { CloudCog as CloudCogIcon };
