"use client";
// Generated from icons/motion/shovel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Shovel as ShovelStatic } from "@/registry/default/components/icons/shovel";

export const Shovel = /* @__PURE__ */ createAnimatedIcon(ShovelStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [4, 20],
      run: [
        [0],
        [0.11, -0.8, 0.8],
        [0.22, 0.7, -0.7, 3],
        [0.33, -1, 1],
        [0.44, 0.8, -0.8, 4],
        [0.57, -1.1, 1.1, -1],
        [0.71, 0.8, -1, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [16.9, 7.1],
      run: [
        [0],
        [0.11, 0, 0, 5],
        [0.22, 0, 0, -7],
        [0.33, 0, 0, 7],
        [0.44, 0, 0, -9],
        [0.57, 0, 0, 8],
        [0.71, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Shovel as ShovelIcon };
