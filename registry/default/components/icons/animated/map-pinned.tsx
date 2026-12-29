"use client";
// Generated from icons/motion/map-pinned.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MapPinned as MapPinnedStatic } from "@/registry/default/components/icons/map-pinned";

export const MapPinned = /* @__PURE__ */ createAnimatedIcon(MapPinnedStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [12, 17],
      run: [
        [0],
        [0.12, 0, 0.8],
        [0.23, 0, -0.4],
        [0.36, 0, 1.3],
        [0.47, 0, 1.4, 0, 1.04, 0.95],
        [0.62, 0, -1.8, 0, 0.98, 1.05],
        [0.8, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.01, 0.94],
        [0.24, 0, 0, 0, 1, 1.01],
        [0.37, 0, 0, 0, 1.03, 0.88],
        [0.48, 0, 0, 0, 1.03, 0.87],
        [0.63, 0, 0, 0, 0.98, 1.08],
        [0.81, 0, 0, 0, 1.01, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MapPinned as MapPinnedIcon };
