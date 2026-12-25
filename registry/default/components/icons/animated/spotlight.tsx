"use client";
// Generated from icons/motion/spotlight.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Spotlight as SpotlightStatic } from "@/registry/default/components/icons/spotlight";

export const Spotlight = /* @__PURE__ */ createAnimatedIcon(SpotlightStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [8, 9],
      run: [
        [0],
        [0.2, 0, 0, 8],
        [0.46, 0, 0, -9],
        [0.64, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [8, 9],
      run: [
        [0],
        [0.2, 0, 0, 8, 1, 1, 0.1],
        [0.46, 0, 0, -9],
        [0.64, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [8, 9],
      run: [
        [0],
        [0.2, 0, 0, 8, 1, 1, 0.1],
        [0.46, 0, 0, -9, 1, 1, 0.6],
        [0.64, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [8, 9],
      run: [
        [0],
        [0.2, 0, 0, 8, 1, 1, 0.1],
        [0.46, 0, 0, -9, 1, 1, 0.2],
        [0.64, 0, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Spotlight as SpotlightIcon };
