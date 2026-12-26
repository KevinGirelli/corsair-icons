"use client";
// Generated from icons/motion/shield-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldCog as ShieldCogStatic } from "@/registry/default/components/icons/shield-cog";

export const ShieldCog = /* @__PURE__ */ createAnimatedIcon(ShieldCogStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 7, 8, 9],
      origin: [12.077, 11.695],
      run: [
        [0],
        [0.12, 0, 0, 30],
        [0.26, 0, 0, -30],
        [0.38, 0, 0, 30],
        [0.48, 0, 0, -30],
        [0.57, 0, 0, 30],
        [0.66, 0, 0, -30],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.36],
        [0.45, 0.8, 0, 6],
        [0.54, -0.2, 0, -5],
        [0.63, 1.6, 0, 6],
        [0.72, 0.8, 0, -5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
  ],
});
export { ShieldCog as ShieldCogIcon };
