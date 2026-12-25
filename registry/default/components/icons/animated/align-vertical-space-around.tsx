"use client";
// Generated from icons/motion/align-vertical-space-around.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignVerticalSpaceAround as AlignVerticalSpaceAroundStatic } from "@/registry/default/components/icons/align-vertical-space-around";

export const AlignVerticalSpaceAround = /* @__PURE__ */ createAnimatedIcon(AlignVerticalSpaceAroundStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.16, 0, -2, 0, 1.04, 0.96],
        [0.38, 0, 2, 0, 1.04, 0.96],
        [0.58, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "linear", "linear", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14],
        [0.26, 0, -2],
        [0.44, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.36],
        [0.48, 0, 2],
        [0.66, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { AlignVerticalSpaceAround as AlignVerticalSpaceAroundIcon };
