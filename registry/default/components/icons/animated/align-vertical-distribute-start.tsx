"use client";
// Generated from icons/motion/align-vertical-distribute-start.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignVerticalDistributeStart as AlignVerticalDistributeStartStatic } from "@/registry/default/components/icons/align-vertical-distribute-start";

export const AlignVerticalDistributeStart = /* @__PURE__ */ createAnimatedIcon(AlignVerticalDistributeStartStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      run: [
        [0],
        [0.24, 0, 3],
        [0.36, 0, 3],
        [0.56, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.24, 0, 2.4],
        [0.42, 0, 2.3],
        [0.66, 0, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { AlignVerticalDistributeStart as AlignVerticalDistributeStartIcon };
