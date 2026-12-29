"use client";
// Generated from icons/motion/map-pin-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinPlus as MapPinPlusStatic } from "@/registry/default/components/icons/map-pin-plus";

export const MapPinPlus = /* @__PURE__ */ createAnimatedIcon(MapPinPlusStatic, {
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
        [0.12, 0, 0, 0, 0.92, 1],
        [0.24],
        [0.37, 0, 0, 0, 0.87, 1],
        [0.48, 0, 0, 0, 0.86, 1],
        [0.63, 0, 0, 0, 1.12],
        [0.81, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.96, 1],
        [0.25, 0, 0, 0, 0.99, 1],
        [0.38, 0, 0, 0, 0.93, 1],
        [0.49, 0, 0, 0, 0.92, 1],
        [0.64, 0, 0, 0, 1.01, 1],
        [0.82, 0, 0, 0, 0.99, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [19, 18],
      run: [
        [0],
        [0.12, 0, 0, 8],
        [0.24, 0, 0, -1],
        [0.37, 0, 0, 14],
        [0.48, 0, 0, 20],
        [0.63, 0, 0, -10, 1.06],
        [0.81, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinPlus as MapPinPlusIcon };
