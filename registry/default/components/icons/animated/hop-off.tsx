"use client";
// Generated from icons/motion/hop-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HopOff as HopOffStatic } from "@/registry/default/components/icons/hop-off";

export const HopOff = /* @__PURE__ */ createAnimatedIcon(HopOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [8],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.98],
        [0.22],
        [0.34, 0, 0, 0, 0.96],
        [0.45],
        [0.58, 0, 0, 0, 0.91],
        [0.74, 0, 0, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3, 4, 7],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0.25, -0.25],
        [0.22],
        [0.34, 0.4, -0.4],
        [0.45],
        [0.58, -0.15, 0.15],
        [0.74, 0.74, -0.74],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, -2.5],
        [0.22, 0, 0, 0.5],
        [0.34, 0, 0, 3.5],
        [0.45, 0, 0, -0.5],
        [0.58, 0, 0, 0, 0.96],
        [0.74, 0, 0, -6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HopOff as HopOffIcon };
