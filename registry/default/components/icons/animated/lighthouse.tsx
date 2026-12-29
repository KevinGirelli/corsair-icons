"use client";
// Generated from icons/motion/lighthouse.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Lighthouse as LighthouseStatic } from "@/registry/default/components/icons/lighthouse";

export const Lighthouse = /* @__PURE__ */ createAnimatedIcon(LighthouseStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3, 4],
      origin: [12, 9],
      run: [
        [0],
        [0.11, 0, 0, 0, 1.1],
        [0.24, 0, 0, 0, 0.9, 0.9, 0.3],
        [0.48, 0, 0, 0, 0.9, 0.9, 0.3],
        [0.64, 0, 0, 0, 1.1],
        [0.82, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [5, 6, 7],
      origin: [12, 9],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.9, 0.9, 0.3],
        [0.26, 0, 0, 0, 1.1],
        [0.38, 0, 0, 0, 0.9, 0.9, 0.3],
        [0.48, 0, 0, 0, 0.9, 0.9, 0.3],
        [0.64, 0, 0, 0, 1.1],
        [0.82, 0, 0, 0, 0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.48],
        [0.62, 0, -0.8, 0, 1.1],
        [0.8, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [10, 11],
      origin: [12, 9],
      run: [
        [0],
        [0.12, 0, 0, 3],
        [0.26, 0, 0, -3],
        [0.48],
        [0.64, 0, 0, 0, 1.08],
        [0.82, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0, 2],
        [0.26, 0, 0, -2],
        [0.49, 0, 0, 0, 1.02, 0.97],
        [0.64, 0, -1],
        [0.82, 0, 0, 0, 1.01, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Lighthouse as LighthouseIcon };
