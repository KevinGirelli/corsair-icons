"use client";
// Generated from icons/motion/map-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPlus as MapPlusStatic } from "@/registry/default/components/icons/map-plus";

export const MapPlus = /* @__PURE__ */ createAnimatedIcon(MapPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 4],
      origin: [11, 20],
      run: [
        [0],
        [0.12, 0, 0, 3, 1, 0.97],
        [0.24, 0, 0, -3, 1, 1.03],
        [0.36, 0, 0, 1, 1.02, 0.95],
        [0.48, 0, 0, 0, 1.02, 0.92],
        [0.62, 0, -0.6, -3, 0.98, 1.03],
        [0.8, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [18, 18],
      run: [
        [0],
        [0.24, 0, 0, 8],
        [0.48, 0, 0, -18, 0.86],
        [0.63, 0, 0, 14, 1.1],
        [0.82, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPlus as MapPlusIcon };
