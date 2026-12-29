"use client";
// Generated from icons/motion/map-pin-x-inside.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinXInside as MapPinXInsideStatic } from "@/registry/default/components/icons/map-pin-x-inside";

export const MapPinXInside = /* @__PURE__ */ createAnimatedIcon(MapPinXInsideStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, -0.7, 0, 1.05],
        [0.24, 0, 0.7, 0, 0.95],
        [0.38, 0, 0, -9],
        [0.5, 0, 0, 9],
        [0.65, 0, 0, -9, 1.13],
        [0.83, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, -1, 2],
        [0.24, 0, 0.5, -2],
        [0.38, 0, 0, -4],
        [0.5, 0, 0, 3],
        [0.65, 0, 0.8, -3, 1.03, 0.95],
        [0.83, 0, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinXInside as MapPinXInsideIcon };
