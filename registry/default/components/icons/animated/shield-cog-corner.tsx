"use client";
// Generated from icons/motion/shield-cog-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldCogCorner as ShieldCogCornerStatic } from "@/registry/default/components/icons/shield-cog-corner";

export const ShieldCogCorner = /* @__PURE__ */ createAnimatedIcon(ShieldCogCornerStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4, 5, 6, 7, 8, 9],
      origin: [17.695, 17.695],
      run: [
        [0],
        [0.1, 0, 0, 28],
        [0.2, 0, 0, -28],
        [0.3, 0, 0, 10],
        [0.44, 0, 0, 10],
        [0.55, 0, 0, -28],
        [0.66, 0, 0, 28],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [8, 10],
      run: [
        [0],
        [0.08, 0.6, 0.4],
        [0.18, 0.3, 0.8],
        [0.3, -1.6, -1.4, -7],
        [0.44, -1.6, -1.4, -7],
        [0.54, 0.6, 0.4],
        [0.65, 0.3, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { ShieldCogCorner as ShieldCogCornerIcon };
