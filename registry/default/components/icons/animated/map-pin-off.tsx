"use client";
// Generated from icons/motion/map-pin-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinOff as MapPinOffStatic } from "@/registry/default/components/icons/map-pin-off";

export const MapPinOff = /* @__PURE__ */ createAnimatedIcon(MapPinOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 4],
      origin: [12, 10],
      run: [
        [0],
        [0.12, 0, 0, -9],
        [0.25, 0, 0, 9],
        [0.38, 0, 0, -4],
        [0.5, 0, 0, 0, 0.92],
        [0.66, 0, 0, 0, 0.86, 0.86, 0.4],
        [0.84, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 3],
      origin: [12, 12],
      run: [
        [0],
        [0.4],
        [0.52, 0, 0, 0, 1.01],
        [0.67, 0, 0, 0, 0.96, 0.96, 0.45],
        [0.85, 0, 0, 0, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03],
        [0.27, 0, 0, 0, 0.99],
        [0.5, 0, 0, 0, 0.96],
        [0.66, 0, 0, 0, 1.08],
        [0.84, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinOff as MapPinOffIcon };
