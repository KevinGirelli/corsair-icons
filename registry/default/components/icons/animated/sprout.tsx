"use client";
// Generated from icons/motion/sprout.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sprout as SproutStatic } from "@/registry/default/components/icons/sprout";

export const Sprout = /* @__PURE__ */ createAnimatedIcon(SproutStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [14, 21],
      run: [
        [0],
        [0.12, 0, 0, 1.5, 1, 1.03],
        [0.26],
        [0.39, 0, 0, -2, 1, 1.08],
        [0.53],
        [0.67, 0, 0, 3],
        [0.84, 0, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.12, 0.22, -0.29, 6],
        [0.26, 0, 0, -2],
        [0.39, -0.3, -0.56, 9],
        [0.53, 0, 0, -3],
        [0.67, 0.42, -0.09, -7],
        [0.84, -0.21, 0.06, 4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Sprout as SproutIcon };
