"use client";
// Generated from icons/motion/fire-extinguisher.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FireExtinguisher as FireExtinguisherStatic } from "@/registry/default/components/icons/fire-extinguisher";

export const FireExtinguisher = /* @__PURE__ */ createAnimatedIcon(FireExtinguisherStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [15, 3],
      run: [
        [0],
        [0.1, 0, 0, 22],
        [0.19],
        [0.29, 0, 0, 22],
        [0.38],
        [0.48, 0, 0, 28],
        [0.74, 0, 0, 28],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      origin: [13, 22],
      run: [
        [0],
        [0.46],
        [0.54, 1.4, 0, 7],
        [0.61, 0.8, 0, 4],
        [0.68, 1.6, 0, 8],
        [0.74, 1, 0, 5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
  ],
});
export { FireExtinguisher as FireExtinguisherIcon };
