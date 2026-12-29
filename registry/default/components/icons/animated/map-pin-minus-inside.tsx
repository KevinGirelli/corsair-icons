"use client";
// Generated from icons/motion/map-pin-minus-inside.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinMinusInside as MapPinMinusInsideStatic } from "@/registry/default/components/icons/map-pin-minus-inside";

export const MapPinMinusInside = /* @__PURE__ */ createAnimatedIcon(MapPinMinusInsideStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, -16],
        [0.23, 0, 0, -6],
        [0.36, 0, 0, -22],
        [0.5, 0, 0, 10],
        [0.66, 0, 0, -24, 1.08],
        [0.84, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.32, 0, 0, 1.5],
        [0.5, 0, 0.9, 0, 1.03, 0.95],
        [0.66, 0, -1.6, 0, 0.97, 1.05],
        [0.84, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinMinusInside as MapPinMinusInsideIcon };
