"use client";
// Generated from icons/motion/align-horizontal-space-around.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignHorizontalSpaceAround as AlignHorizontalSpaceAroundStatic } from "@/registry/default/components/icons/align-horizontal-space-around";

export const AlignHorizontalSpaceAround = /* @__PURE__ */ createAnimatedIcon(AlignHorizontalSpaceAroundStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.22, 2],
        [0.36, 2.1],
        [0.52, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22, -2],
        [0.36, -2.1],
        [0.52, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.24, 0, 0, 0, 0.87, 1.05],
        [0.35, 0, 0, 0, 0.87, 1.07],
        [0.5, 0, 0, 0, 1.13, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { AlignHorizontalSpaceAround as AlignHorizontalSpaceAroundIcon };
