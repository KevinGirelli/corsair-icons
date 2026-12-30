"use client";
// Generated from icons/motion/glass-water.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GlassWater as GlassWaterStatic } from "@/registry/default/components/icons/glass-water";

export const GlassWater = /* @__PURE__ */ createAnimatedIcon(GlassWaterStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1.15],
        [0.21, 0, 0, 0, 1, 0.86],
        [0.32, 0, 0, 0, 1, 1.15],
        [0.43, 0, 0, 0, 1, 0.82],
        [0.58, 0, 0, 0, 1, 0.8],
        [0.73, 0, 0, 0, 1, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.1, 0, -0.6],
        [0.21],
        [0.32, 0, -1],
        [0.43],
        [0.58, 0, 0.3],
        [0.73, 0, -0.5, 2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { GlassWater as GlassWaterIcon };
