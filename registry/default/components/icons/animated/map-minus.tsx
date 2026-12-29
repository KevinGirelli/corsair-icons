"use client";
// Generated from icons/motion/map-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapMinus as MapMinusStatic } from "@/registry/default/components/icons/map-minus";

export const MapMinus = /* @__PURE__ */ createAnimatedIcon(MapMinusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [18, 18],
      run: [
        [0],
        [0.14, 0, 0, -8],
        [0.28, 0, 0, 9],
        [0.44, 0, 0.2, -12],
        [0.62, 0, 0, 9],
        [0.8, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [11, 12],
      run: [
        [0],
        [0.13, 0, 0, -3],
        [0.27, 0, 0, 4],
        [0.44, 0, 0, -6],
        [0.6, 0, -1, 3],
        [0.79, 0, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapMinus as MapMinusIcon };
