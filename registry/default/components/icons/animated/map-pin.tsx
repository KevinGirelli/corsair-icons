"use client";
// Generated from icons/motion/map-pin.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPin as MapPinStatic } from "@/registry/default/components/icons/map-pin";

export const MapPin = /* @__PURE__ */ createAnimatedIcon(MapPinStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.11, 0, 0.3, -7],
        [0.22, 0, -1.2],
        [0.33, 0, 0.3, 7],
        [0.47, 0, -2],
        [0.62, 0, 0.7, 0, 1.05, 0.93],
        [0.8, 0, -0.4, 0, 0.98, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.11, -0.7],
        [0.22],
        [0.33, 0.7],
        [0.47, 0, 0, 0, 0.86],
        [0.63, 0, 0.5, 0, 1.12, 1.04],
        [0.81, 0, 0, 0, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPin as MapPinIcon };
