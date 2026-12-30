"use client";
// Generated from icons/motion/mountain-snow.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MountainSnow as MountainSnowStatic } from "@/registry/default/components/icons/mountain-snow";

export const MountainSnow = /* @__PURE__ */ createAnimatedIcon(MountainSnowStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12.93, 15.2],
      run: [
        [0],
        [0.14, 0, -0.7, 0, 0.968, 1],
        [0.3, 0, 0.6, 0, 1.027, 1],
        [0.45, 0, -1.1, 0, 0.95, 0.96],
        [0.6, 0, -0.9, 0, 0.96, 1],
        [0.78, 0, 1, 0, 1.0455, 1],
        [0.9, 0, 0.7, 0, 1.032, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.97],
        [0.3],
        [0.45, 0, 0, 0, 1, 0.92],
        [0.6, 0, 0, 0, 1, 0.96],
        [0.78, 0, 0, 0, 1, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { MountainSnow as MountainSnowIcon };
