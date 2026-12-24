"use client";
// Generated from icons/motion/waves-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { WavesHorizontal as WavesHorizontalStatic } from "@/registry/default/components/icons/waves-horizontal";

export const WavesHorizontal = /* @__PURE__ */ createAnimatedIcon(WavesHorizontalStatic, {
  duration: 1400,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.18, 2.2, -0.5],
        [0.4, -1.9, 0.5],
        [0.6, 1.1, -0.2],
        [0.76, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.24, -2.2, -0.5],
        [0.46, 1.9, 0.5],
        [0.66, -1.1, -0.2],
        [0.82, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.3, 2.2, -0.5],
        [0.52, -1.9, 0.5],
        [0.72, 1.1, -0.2],
        [0.88, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { WavesHorizontal as WavesHorizontalIcon };
