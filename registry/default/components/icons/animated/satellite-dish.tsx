"use client";
// Generated from icons/motion/satellite-dish.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SatelliteDish as SatelliteDishStatic } from "@/registry/default/components/icons/satellite-dish";

export const SatelliteDish = /* @__PURE__ */ createAnimatedIcon(SatelliteDishStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 0, 0, 1.17, 1.17, 0],
        [0.36, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.26, 0, 0, 0, 1.1, 1.1, 0],
        [0.52, 0, 0, 0, 0.85],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 3],
      origin: [7, 17],
      run: [
        [0],
        [0.44],
        [0.58, -1.1, 1.1],
        [0.74, 0.4, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SatelliteDish as SatelliteDishIcon };
