"use client";
// Generated from icons/motion/radar.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Radar as RadarStatic } from "@/registry/default/components/icons/radar";

export const Radar = /* @__PURE__ */ createAnimatedIcon(RadarStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, -38],
        [0.28, 0, 0, -35],
        [0.48, 0, 0, 40],
        [0.6, 0, 0, 37],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [1, 4],
      origin: "center",
      run: [
        [0],
        [0.5],
        [0.58, 0, 0, 0, 0.5],
        [0.66, 0, 0, 0, 1.3],
        [0.74, 0, 0, 0, 0.5],
        [0.82, 0, 0, 0, 1.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Radar as RadarIcon };
