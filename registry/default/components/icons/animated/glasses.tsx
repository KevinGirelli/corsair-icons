"use client";
// Generated from icons/motion/glasses.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Glasses as GlassesStatic } from "@/registry/default/components/icons/glasses";

export const Glasses = /* @__PURE__ */ createAnimatedIcon(GlassesStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3, 4],
      origin: [12, 13],
      run: [
        [0],
        [0.15, 0, -0.8, 0, 0.93],
        [0.3, 0, 0.4, 0, 1.06],
        [0.45, 0, -1.2, 0, 0.91],
        [0.57, 0, -1.2, 0, 0.91],
        [0.71, 0, 1.8, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [6, 15],
      run: [
        [0],
        [0.15, 0.42, -0.94, 0, 0.93],
        [0.3, -0.36, 0.52, 0, 1.06],
        [0.45, 0.54, -1.38, 0, 0.91],
        [0.57, 0.54, -1.38, 0, 0.946, 0.819],
        [0.71, -0.096, 1.483, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [18, 15],
      run: [
        [0],
        [0.15, -0.42, -0.94, 0, 0.93],
        [0.3, 0.36, 0.52, 0, 1.06],
        [0.45, -0.54, -1.38, 0, 0.91],
        [0.57, -0.54, -1.38, 0, 0.946, 0.819],
        [0.71, -0.113, 2.111, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Glasses as GlassesIcon };
