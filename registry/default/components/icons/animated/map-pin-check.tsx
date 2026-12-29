"use client";
// Generated from icons/motion/map-pin-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinCheck as MapPinCheckStatic } from "@/registry/default/components/icons/map-pin-check";

export const MapPinCheck = /* @__PURE__ */ createAnimatedIcon(MapPinCheckStatic, {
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
        [0.11, -1],
        [0.22, 1],
        [0.33, -0.6, 0.8],
        [0.46, 0, 1],
        [0.62, 0, -0.8, 0, 1.12],
        [0.8, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [18, 20],
      run: [
        [0],
        [0.46, 0, 0, -8, 0.85],
        [0.63, 0, 0, 8, 1.15],
        [0.81, 0, 0, -2, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.22, 0, 0, 1],
        [0.34, 0, 0, -1],
        [0.47, 0, 0, 0, 1.01, 0.98],
        [0.62, 0, -1],
        [0.8, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinCheck as MapPinCheckIcon };
