"use client";
// Generated from icons/motion/align-horizontal-distribute-start.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignHorizontalDistributeStart as AlignHorizontalDistributeStartStatic } from "@/registry/default/components/icons/align-horizontal-distribute-start";

export const AlignHorizontalDistributeStart = /* @__PURE__ */ createAnimatedIcon(AlignHorizontalDistributeStartStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      run: [
        [0],
        [0.18, 3.2],
        [0.3, 3.2],
        [0.4, 1.6],
        [0.52, 1.6],
        [0.62, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.18, -2],
        [0.52, -2],
        [0.64, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { AlignHorizontalDistributeStart as AlignHorizontalDistributeStartIcon };
