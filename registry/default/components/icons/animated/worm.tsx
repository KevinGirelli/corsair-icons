"use client";
// Generated from icons/motion/worm.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Worm as WormStatic } from "@/registry/default/components/icons/worm";

export const Worm = /* @__PURE__ */ createAnimatedIcon(WormStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [17.5, 15],
      run: [
        [0],
        [0.12, 0, 0, -7],
        [0.25, 0, 0, 6],
        [0.39, 0, 0, -10],
        [0.53, 0, 0, 9],
        [0.67, 0, 0, -4],
        [0.83, 0, 0, 11],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [19.6, 18.8],
      run: [
        [0],
        [0.12, 0, 0, 6],
        [0.25, 0, 0, -5],
        [0.39, 0, 0, 9],
        [0.53, 0, 0, -8],
        [0.67, 0, 0, 4],
        [0.83, 0, 0, -10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [18, 17],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.02, 0.97],
        [0.25, 0, 0, 0, 0.95, 1.02],
        [0.39, 0, 0, 0, 1.03, 0.96],
        [0.53, 0, 0, 0, 0.92, 1.03],
        [0.67, 0, 0, 0, 1.02, 0.98],
        [0.83, 0, 0, 0, 0.94, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, -0.5, 1],
        [0.25, 0, 0.2, -1],
        [0.39, 0, -0.7, 2],
        [0.53, 0, 0.4, -1.5],
        [0.67, 0, -0.4],
        [0.83, -1, -0.3, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Worm as WormIcon };
