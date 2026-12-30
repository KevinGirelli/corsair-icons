"use client";
// Generated from icons/motion/waves-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WavesVertical as WavesVerticalStatic } from "@/registry/default/components/icons/waves-vertical";

export const WavesVertical = /* @__PURE__ */ createAnimatedIcon(WavesVerticalStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [5, 22],
      run: [
        [0],
        [0.13, 0, -1, 0, 1.12, 1],
        [0.3, 0, 0.4, 0, 0.85, 1],
        [0.47, 0, -1.4, 0, 1.15, 1],
        [0.64, 0, 0.3, 0, 0.9, 1],
        [0.82, 0, -1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.2, 0, -1.2, 0, 0.85, 1],
        [0.37, 0, 0.4, 0, 1.14, 1],
        [0.54, 0, -1.7, 0, 0.85, 1],
        [0.71, 0, 0.4],
        [0.88, 0, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [19, 22],
      run: [
        [0],
        [0.1, 0, 0.4],
        [0.27, 0, -1.3, 0, 1.14, 1],
        [0.44, 0, 0.5, 0, 0.86, 1],
        [0.61, 0, -1.8, 0, 1.12, 1],
        [0.78, 0, 0.5, 0, 0.92, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { WavesVertical as WavesVerticalIcon };
