"use client";
// Generated from icons/motion/align-start-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignStartHorizontal as AlignStartHorizontalStatic } from "@/registry/default/components/icons/align-start-horizontal";

export const AlignStartHorizontal = /* @__PURE__ */ createAnimatedIcon(AlignStartHorizontalStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [7, 2],
      run: [
        [0],
        [0.2, 0, 0, 6],
        [0.44, 0, 0, -4.6],
        [0.68, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [17, 2],
      run: [
        [0],
        [0.06],
        [0.25, 0, 0, 4.6],
        [0.5, 0, 0, -6],
        [0.75, 0, 0, 2.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.14, 1.6],
        [0.36, -0.9],
        [0.6, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { AlignStartHorizontal as AlignStartHorizontalIcon };
