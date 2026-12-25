"use client";
// Generated from icons/motion/align-start-vertical.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { AlignStartVertical as AlignStartVerticalStatic } from "@/registry/default/components/icons/align-start-vertical";

export const AlignStartVertical = /* @__PURE__ */ createAnimatedIcon(AlignStartVerticalStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.22, 2.9],
        [0.36, 2.9],
        [0.54, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.22, 2.3],
        [0.42, 2.3],
        [0.64, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.22, 2.3],
        [0.42, 4.4],
        [0.5, 4.4],
        [0.76, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { AlignStartVertical as AlignStartVerticalIcon };
