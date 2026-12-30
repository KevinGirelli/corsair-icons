"use client";
// Generated from icons/motion/waves-ladder.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WavesLadder as WavesLadderStatic } from "@/registry/default/components/icons/waves-ladder";

export const WavesLadder = /* @__PURE__ */ createAnimatedIcon(WavesLadderStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 18],
      run: [
        [0],
        [0.12, -0.8],
        [0.25, 0.7],
        [0.39, -1.1],
        [0.53, 0.9],
        [0.7, -1.7],
        [0.86, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0, 2, 3, 4],
      origin: [12, 18],
      run: [
        [0],
        [0.12, 0, 0, 0, 1, 1.02],
        [0.25, 0, 0, 0, 1, 0.99],
        [0.39, 0, 0, 1, 1, 1.04],
        [0.53, 0, 0, 0, 1, 0.98],
        [0.7, 0, 0, -2.5, 1, 1.08],
        [0.86, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { WavesLadder as WavesLadderIcon };
