"use client";
// Generated from icons/motion/map.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Map as MapStatic } from "@/registry/default/components/icons/map";

export const Map = /* @__PURE__ */ createAnimatedIcon(MapStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.3, 0, 0, 0, 0.82, 1.02],
        [0.38, 0, 0, 0, 0.83, 1.02],
        [0.62, 0, 0, 0, 1.06, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.3, -1.05],
        [0.38, -1],
        [0.62, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.3, 1.05],
        [0.38, 1],
        [0.62, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
  still: ["filled"],
  tone: [0],
});
export { Map as MapIcon };
