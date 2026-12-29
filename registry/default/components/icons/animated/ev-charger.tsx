"use client";
// Generated from icons/motion/ev-charger.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { EvCharger as EvChargerStatic } from "@/registry/default/components/icons/ev-charger";

export const EvCharger = /* @__PURE__ */ createAnimatedIcon(EvChargerStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [9, 14],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.08],
        [0.24, 0, 0, 0, 0.96],
        [0.36, 0, 0, -3, 1.08],
        [0.5, 0, 0, 4, 0.92],
        [0.64, 0, -1, -6, 1.08],
        [0.8, 0, 0.3, 3, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0],
      origin: [14, 13],
      run: [
        [0],
        [0.15, 0, 0, -3],
        [0.27, 0, 0, 1],
        [0.39, 0, 0, -4],
        [0.52, 0, 0, 1],
        [0.66, 0, 0, -7],
        [0.82, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1, 3],
      origin: [8, 21],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.02],
        [0.36, 0, 0, 0, 1, 1.03],
        [0.51, 0, 0, 0, 1.01, 0.96],
        [0.65, 0, 0, 0, 0.98, 1.08],
        [0.81, 0, 0, 0, 1, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { EvCharger as EvChargerIcon };
