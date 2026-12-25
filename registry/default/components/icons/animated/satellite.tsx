"use client";
// Generated from icons/motion/satellite.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Satellite as SatelliteStatic } from "@/registry/default/components/icons/satellite";

export const Satellite = /* @__PURE__ */ createAnimatedIcon(SatelliteStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 4],
      origin: [12, 11],
      run: [
        [0],
        [0.24, 0, 0, -10],
        [0.6, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [3, 21],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 0.3, 0.3, 0],
        [0.3, 0, 0, 0, 1.12],
        [0.42, 0, 0, 0, 1.2, 1.2, 0],
        [0.48, 0, 0, 0, 0.3, 0.3, 0],
        [0.7, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Satellite as SatelliteIcon };
