"use client";
// Generated from icons/motion/mountain.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mountain as MountainStatic } from "@/registry/default/components/icons/mountain";

export const Mountain = /* @__PURE__ */ createAnimatedIcon(MountainStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.97, 1.06],
        [0.23, 0, 0, 0, 1.03, 0.95],
        [0.34, 0, 0, 0, 0.99, 1.03],
        [0.5, 0, 0, 0, 0.95, 1.09],
        [0.63, 0, 0, 0, 1.04, 0.93],
        [0.81, 0, 0, 0, 1.01, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, -0.7],
        [0.23, 0.6],
        [0.34, -0.3],
        [0.5, 1],
        [0.63, -0.8],
        [0.81, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Mountain as MountainIcon };
