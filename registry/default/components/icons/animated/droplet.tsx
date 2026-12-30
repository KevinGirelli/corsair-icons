"use client";
// Generated from icons/motion/droplet.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Droplet as DropletStatic } from "@/registry/default/components/icons/droplet";

export const Droplet = /* @__PURE__ */ createAnimatedIcon(DropletStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.12, 0, 0, 0, 0.96, 1.05],
        [0.25, 0, 0, 0, 1.05, 0.96],
        [0.4, 0, 0, 0, 0.93, 1.08],
        [0.53, 0, 0, 0, 1.09, 0.91],
        [0.72, 0, 0, 0, 0.92, 1.09],
        [0.86, 0, 0, 0, 1.04, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 3],
      run: [
        [0],
        [0.12, 0, 0, -2],
        [0.25, 0, 0, 2],
        [0.4, 0, 0, -3],
        [0.53, 0, -1, 1],
        [0.72, 0, 0.4],
        [0.86, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Droplet as DropletIcon };
