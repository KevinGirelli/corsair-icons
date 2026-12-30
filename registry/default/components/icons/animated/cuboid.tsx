"use client";
// Generated from icons/motion/cuboid.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cuboid as CuboidStatic } from "@/registry/default/components/icons/cuboid";

export const Cuboid = /* @__PURE__ */ createAnimatedIcon(CuboidStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.13, 0, 0, -6],
        [0.26, 0, 0, 4],
        [0.39, 0, 0, -8, 0.96, 1.02],
        [0.52, 0, 0, 6],
        [0.7, 0, 0, -13, 0.95],
        [0.87, 0, 0, 2, 1.03, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.13],
        [0.26, 1.1],
        [0.39],
        [0.52, -1.1],
        [0.7, 0, -1.6],
        [0.87, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { Cuboid as CuboidIcon };
