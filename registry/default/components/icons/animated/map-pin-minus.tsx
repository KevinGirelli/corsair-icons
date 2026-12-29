"use client";
// Generated from icons/motion/map-pin-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinMinus as MapPinMinusStatic } from "@/registry/default/components/icons/map-pin-minus";

export const MapPinMinus = /* @__PURE__ */ createAnimatedIcon(MapPinMinusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 22],
      run: [
        [0],
        [0.12, -0.3, 0, -1.5],
        [0.25, -1.2, 0, -3],
        [0.38, -0.2],
        [0.5, -0.6],
        [0.64, -1.4, 0, -4],
        [0.82, 0.1, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [22, 18],
      run: [
        [0],
        [0.14, 0, 0, 5],
        [0.27, 0, 0, -2],
        [0.4, 0, 0, 6],
        [0.51, 0, 0, 7],
        [0.65, 0, 0, -6],
        [0.82, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { MapPinMinus as MapPinMinusIcon };
