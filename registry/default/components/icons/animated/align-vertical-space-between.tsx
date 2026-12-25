"use client";
// Generated from icons/motion/align-vertical-space-between.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignVerticalSpaceBetween as AlignVerticalSpaceBetweenStatic } from "@/registry/default/components/icons/align-vertical-space-between";

export const AlignVerticalSpaceBetween = /* @__PURE__ */ createAnimatedIcon(AlignVerticalSpaceBetweenStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      run: [
        [0],
        [0.1, 0, -1.1],
        [0.18, 0, -1.1],
        [0.28, 0, -2.1],
        [0.36, 0, -2.1],
        [0.46, 0, -3],
        [0.58, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.1, 0, 1.2],
        [0.18, 0, 0.2],
        [0.28, 0, 1.2],
        [0.36, 0, 0.2],
        [0.46, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { AlignVerticalSpaceBetween as AlignVerticalSpaceBetweenIcon };
