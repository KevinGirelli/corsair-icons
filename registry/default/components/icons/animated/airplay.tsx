"use client";
// Generated from icons/motion/airplay.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Airplay as AirplayStatic } from "@/registry/default/components/icons/airplay";

export const Airplay = /* @__PURE__ */ createAnimatedIcon(AirplayStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.06, 0.84],
        [0.36, 0, -1.8, 0, 0.96, 1.08],
        [0.54, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.26],
        [0.44, 0, -1.4],
        [0.62, 0, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Airplay as AirplayIcon };
