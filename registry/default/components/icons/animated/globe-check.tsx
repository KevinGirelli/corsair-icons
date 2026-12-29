"use client";
// Generated from icons/motion/globe-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GlobeCheck as GlobeCheckStatic } from "@/registry/default/components/icons/globe-check";

export const GlobeCheck = /* @__PURE__ */ createAnimatedIcon(GlobeCheckStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 7],
        [0.22, 0, 0, 5],
        [0.33, 0, 0, 11],
        [0.47, 0, 0, 15],
        [0.64, 0, 0, -6],
        [0.82, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [17, 8],
      run: [
        [0],
        [0.22, 0, 0.4],
        [0.47, 0, 0, -8, 0.86],
        [0.65, 0, -0.4, 8, 1.08],
        [0.83, 0, 0, -2, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { GlobeCheck as GlobeCheckIcon };
