"use client";
// Generated from icons/motion/cannabis-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CannabisOff as CannabisOffStatic } from "@/registry/default/components/icons/cannabis-off";

export const CannabisOff = /* @__PURE__ */ createAnimatedIcon(CannabisOffStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, -3],
        [0.3, 0, 0, 2, 0.96],
        [0.45, 0, 0, -4],
        [0.6, 0, 0, 3, 0.92],
        [0.78, 0, 0, -2, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1, 2, 4],
      origin: [18, 6],
      run: [
        [0],
        [0.15, 0.3, -0.3],
        [0.3],
        [0.45, 0.5, -0.5],
        [0.6, 0.2, -0.2],
        [0.78, 0.8, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 5],
      origin: [12, 22],
      run: [
        [0],
        [0.15, 0, 0, -1],
        [0.45, 0, 0, -1.5, 0.98],
        [0.6],
        [0.78, 0, 0, -2, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { CannabisOff as CannabisOffIcon };
