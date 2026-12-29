"use client";
// Generated from icons/motion/map-pin-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinSearch as MapPinSearchStatic } from "@/registry/default/components/icons/map-pin-search";

export const MapPinSearch = /* @__PURE__ */ createAnimatedIcon(MapPinSearchStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [18, 18],
      run: [
        [0],
        [0.13, -0.4, 0.5, 6],
        [0.26, 0.5, -0.3, -6],
        [0.4, -0.3, -0.3],
        [0.5, -0.3, -0.3],
        [0.65, 0.9, 0.9, 0, 1.05],
        [0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 10],
      run: [
        [0],
        [0.26, 0.4],
        [0.41, 0.2, 0.2, 0, 0.94],
        [0.51, 0.2, 0.2, 0, 0.9],
        [0.66, 0, -0.4, 0, 1.15],
        [0.83, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.14, 0, 0, -1],
        [0.27, 0, 0, 1],
        [0.51, 0, 0, 0, 1.01, 0.98],
        [0.66, 0, -1.05, -1.5],
        [0.83, 0, 0, 0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinSearch as MapPinSearchIcon };
