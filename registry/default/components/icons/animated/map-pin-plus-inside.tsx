"use client";
// Generated from icons/motion/map-pin-plus-inside.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinPlusInside as MapPinPlusInsideStatic } from "@/registry/default/components/icons/map-pin-plus-inside";

export const MapPinPlusInside = /* @__PURE__ */ createAnimatedIcon(MapPinPlusInsideStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.09, 0, 0.4, 0, 1.01, 0.98],
        [0.17],
        [0.27, 0, 0.6, 0, 1.02, 0.97],
        [0.35],
        [0.49, 0, 1.3, 0, 1.06, 0.9],
        [0.66, 0, -1, 0, 0.98, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [12, 10],
      run: [
        [0],
        [0.09, 0, 0, 0, 1.08],
        [0.17, 0, 0, 0, 0.98],
        [0.27, 0, 0, 0, 1.12],
        [0.35, 0, 0, 0, 0.97],
        [0.49, 0, 0, 0, 1.15, 0.95],
        [0.67, 0, 0, 0, 0.94, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinPlusInside as MapPinPlusInsideIcon };
