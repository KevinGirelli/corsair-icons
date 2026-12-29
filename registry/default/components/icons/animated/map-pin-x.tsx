"use client";
// Generated from icons/motion/map-pin-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinX as MapPinXStatic } from "@/registry/default/components/icons/map-pin-x";

export const MapPinX = /* @__PURE__ */ createAnimatedIcon(MapPinXStatic, {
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
        [0.09, 0, 0, 0, 0.88],
        [0.18, 0, 0, 0, 1.03],
        [0.3, 0, 0, 0, 0.86],
        [0.39, 0, 0, 0, 1.04],
        [0.5, 0, 0, 0, 0.95],
        [0.65, -1, 0, 0, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [19, 18],
      run: [
        [0],
        [0.4],
        [0.5, 0, 0, 8, 0.95],
        [0.6, 0, 0, -16, 1.08],
        [0.7, 0, 0, 14],
        [0.82, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.09, 0, 0, -0.8],
        [0.18],
        [0.3, 0, 0, -1.2],
        [0.39],
        [0.5, 0, 0, 1],
        [0.64, -1.05, 0, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MapPinX as MapPinXIcon };
