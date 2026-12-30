"use client";
// Generated from icons/motion/waves-arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WavesArrowDown as WavesArrowDownStatic } from "@/registry/default/components/icons/waves-arrow-down";

export const WavesArrowDown = /* @__PURE__ */ createAnimatedIcon(WavesArrowDownStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 2],
      run: [
        [0],
        [0.13, 0, 0.8],
        [0.26, 0, -0.4],
        [0.41, 0, 1.2],
        [0.55, 0, -0.5],
        [0.73, 0, 1.4],
        [0.88, 0, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 15],
      run: [
        [0],
        [0.13, -0.8, 0.4],
        [0.26, 0.7, 0.4],
        [0.41, -1.1, 0.8],
        [0.55, 1, 0.8],
        [0.73, -1.4, 1.3],
        [0.88, 0.4, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3],
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0.8, 0.3],
        [0.26, -0.8, 0.4],
        [0.41, 1.2, 0.7],
        [0.55, -1.1, 0.8],
        [0.73, 1.3, 1.2],
        [0.88, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { WavesArrowDown as WavesArrowDownIcon };
