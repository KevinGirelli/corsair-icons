"use client";
// Generated from icons/motion/list-start.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ListStart as ListStartStatic } from "@/registry/default/components/icons/list-start";

export const ListStart = /* @__PURE__ */ createAnimatedIcon(ListStartStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [3, 5],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.3, 1],
        [0.32, 0, 0, 0, 0.3, 1],
        [0.5, 0, 0, 0, 1.02, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [3, 4],
      run: [
        [0],
        [0.2, 1.3],
        [0.28, 1.3],
        [0.4, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.32],
        [0.44, 0, 1.7],
        [0.56, 1.2, 1.7],
        [0.68, -1.1, 1.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.36],
        [0.48, 0, 1.7],
        [0.6, -1.1, 1.7],
        [0.72, 1.2, 1.7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { ListStart as ListStartIcon };
