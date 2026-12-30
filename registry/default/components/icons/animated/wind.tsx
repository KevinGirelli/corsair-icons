"use client";
// Generated from icons/motion/wind.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Wind as WindStatic } from "@/registry/default/components/icons/wind";

export const Wind = /* @__PURE__ */ createAnimatedIcon(WindStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [2, 8],
      run: [
        [0],
        [0.11, 1.1],
        [0.24, -0.4],
        [0.4, 1.6],
        [0.54, -0.5],
        [0.72, 2, 0, 0, 1.02],
        [0.87, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [2, 12],
      run: [
        [0],
        [0.16, 1],
        [0.3, -0.6],
        [0.46, 1.5],
        [0.6, -0.4],
        [0.78, 1.8],
        [0.91, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [2, 16],
      run: [
        [0],
        [0.21, 1.2],
        [0.35, -0.4],
        [0.51, 1.8],
        [0.66, -0.6],
        [0.83, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Wind as WindIcon };
