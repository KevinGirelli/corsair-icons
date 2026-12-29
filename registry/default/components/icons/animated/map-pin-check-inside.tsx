"use client";
// Generated from icons/motion/map-pin-check-inside.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinCheckInside as MapPinCheckInsideStatic } from "@/registry/default/components/icons/map-pin-check-inside";

export const MapPinCheckInside = /* @__PURE__ */ createAnimatedIcon(MapPinCheckInsideStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, -6],
        [0.24, 0, 0, 6],
        [0.36, 0, 0.6, -3],
        [0.47, 0, 0.9, 0, 1.03, 0.95],
        [0.62, 0, -1.4, 0, 0.98, 1.05],
        [0.8, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, 8],
        [0.24, 0, 0, -8],
        [0.47, 0, 0, 0, 0.85],
        [0.63, 0, 0, -6, 1.15],
        [0.81, 0, 0, 2, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinCheckInside as MapPinCheckInsideIcon };
