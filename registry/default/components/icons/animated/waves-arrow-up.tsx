"use client";
// Generated from icons/motion/waves-arrow-up.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WavesArrowUp as WavesArrowUpStatic } from "@/registry/default/components/icons/waves-arrow-up";

export const WavesArrowUp = /* @__PURE__ */ createAnimatedIcon(WavesArrowUpStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [12, 10],
      run: [
        [0],
        [0.17, 0, -0.7],
        [0.33, 0, -0.3],
        [0.5, 0, -1.4],
        [0.65, 0, -0.9],
        [0.82, 0, -2.1, 0, 1, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.17, 0.7, -0.4],
        [0.33, -0.5, -0.1],
        [0.5, 1.1, -0.9],
        [0.65, -0.7, -0.5],
        [0.82, 0.5, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.17, -0.8, -0.5],
        [0.33, 0.6, -0.2],
        [0.5, -1.3, -1],
        [0.65, 0.8, -0.6],
        [0.82, -0.6, -1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { WavesArrowUp as WavesArrowUpIcon };
