"use client";
// Generated from icons/motion/droplet-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { DropletOff as DropletOffStatic } from "@/registry/default/components/icons/droplet-off";

export const DropletOff = /* @__PURE__ */ createAnimatedIcon(DropletOffStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 3],
        [0.28, 0, 0, -1],
        [0.43, 0, 0, 5, 0.97],
        [0.58, 0, 0, -3],
        [0.76, 0, 0, -6, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [16, 8],
      run: [
        [0],
        [0.14, 0.4, -0.4],
        [0.28],
        [0.43, 0.6, -0.6],
        [0.58, 0.2, -0.2],
        [0.76, 1, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [10, 16],
      run: [
        [0],
        [0.14, 0, 0, 1.5],
        [0.28, 0, 0, -1],
        [0.43, 0, 0, 2, 0.97],
        [0.58],
        [0.76, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { DropletOff as DropletOffIcon };
