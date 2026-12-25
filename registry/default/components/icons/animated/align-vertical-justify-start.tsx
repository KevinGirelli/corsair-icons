"use client";
// Generated from icons/motion/align-vertical-justify-start.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignVerticalJustifyStart as AlignVerticalJustifyStartStatic } from "@/registry/default/components/icons/align-vertical-justify-start";

export const AlignVerticalJustifyStart = /* @__PURE__ */ createAnimatedIcon(AlignVerticalJustifyStartStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.18, 0, 2.6, -1.5],
        [0.44, 0, -0.5, 1.5],
        [0.66, 0, 0.4, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.21, 0, 2.2, 3],
        [0.48, 0, -0.8, -3],
        [0.72, 0, 0.4, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.42],
        [0.54, 0, -1.4],
        [0.74, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { AlignVerticalJustifyStart as AlignVerticalJustifyStartIcon };
