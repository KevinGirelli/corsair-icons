"use client";
// Generated from icons/motion/telescope.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Telescope as TelescopeStatic } from "@/registry/default/components/icons/telescope";

export const Telescope = /* @__PURE__ */ createAnimatedIcon(TelescopeStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 4],
      origin: [12, 13],
      run: [
        [0],
        [0.14, 0, -0.24, -7],
        [0.29, 0, 0, 2],
        [0.44, 0, 0, 5],
        [0.58, 0, -0.1, -3],
        [0.76, 0, -0.38, -11],
        [0.89, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.14, -0.6],
        [0.29],
        [0.44, 0.8],
        [0.58],
        [0.76, 0, -1.1],
        [0.89, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Telescope as TelescopeIcon };
