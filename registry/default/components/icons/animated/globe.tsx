"use client";
// Generated from icons/motion/globe.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Globe as GlobeStatic } from "@/registry/default/components/icons/globe";

export const Globe = /* @__PURE__ */ createAnimatedIcon(GlobeStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 3, 0, 0, 0.84, 0.96],
        [0.32, 4.3, 0, 0, 0.72, 0.88, 0],
        [0.34, -4.3, 0, 0, 0.72, 0.88, 0],
        [0.42, -3, 0, 0, 0.84, 0.96],
        [0.7, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.3, 0, 0, -9],
        [0.66, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Globe as GlobeIcon };
