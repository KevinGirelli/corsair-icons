"use client";
// Generated from icons/motion/map-pin-pen.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinPen as MapPinPenStatic } from "@/registry/default/components/icons/map-pin-pen";

export const MapPinPen = /* @__PURE__ */ createAnimatedIcon(MapPinPenStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [13, 22],
      run: [
        [0],
        [0.09, 0, 0, 4],
        [0.17, 0, 0, -3],
        [0.26, 0, 0, 5],
        [0.35, 0, 0, -4],
        [0.46, 0, 0, 2],
        [0.6, 0, 0.2, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [10, 10],
      run: [
        [0],
        [0.17, -0.7],
        [0.35, 0.2],
        [0.47, 0, 0, 0, 0.88],
        [0.61, -0.35, 0, 0, 1.09],
        [0.8, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [10, 21],
      run: [
        [0],
        [0.1, 0, 0, -0.8],
        [0.26, 0, 0, -1.2],
        [0.47, 0, 0, 0.3],
        [0.61, -1.05, 0, -1],
        [0.8, 0, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinPen as MapPinPenIcon };
