"use client";
// Generated from icons/motion/map-pin-house.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinHouse as MapPinHouseStatic } from "@/registry/default/components/icons/map-pin-house";

export const MapPinHouse = /* @__PURE__ */ createAnimatedIcon(MapPinHouseStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [18, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.05],
        [0.23, 0, 0, 0, 1, 0.97],
        [0.35, 0, 0, 0, 1, 1.06],
        [0.47, 0, 0, 0, 1.02, 0.88],
        [0.62, 0, 0, 0, 0.98, 1.07],
        [0.8, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [18, 22],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.05],
        [0.23, 0, 0, 0, 1, 0.97],
        [0.35, 0, 0, 0, 1, 1.06],
        [0.47, 0, 0, 0, 1, 0.88],
        [0.62, 0, 0, 0, 1, 1.07],
        [0.8, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [10, 10],
      run: [
        [0],
        [0.12, 0, -0.6],
        [0.23, 0, 0.3],
        [0.35, 0, -1],
        [0.47, 0, 0.8],
        [0.63, 0, -1.1],
        [0.81, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, -1],
        [0.36, 0, 0, -1.5],
        [0.48, 0, 0, 1],
        [0.63, 0, -1, -1.5],
        [0.81, 0, 0.1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinHouse as MapPinHouseIcon };
