"use client";
// Generated from icons/motion/traffic-cone.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrafficCone as TrafficConeStatic } from "@/registry/default/components/icons/traffic-cone";

export const TrafficCone = /* @__PURE__ */ createAnimatedIcon(TrafficConeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 0, 3],
      origin: [12, 20],
      run: [
        [0],
        [0.16, 0, 0, 8.68],
        [0.36, 0, 0, -6.72],
        [0.54, 0, 0, 4.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.16, 0, 0, 6.2],
        [0.36, 0, 0, -4.8],
        [0.54, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { TrafficCone as TrafficConeIcon };
