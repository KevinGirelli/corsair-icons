"use client";
// Generated from icons/motion/trash-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { TrashOff as TrashOffStatic } from "@/registry/default/components/icons/trash-off";

export const TrashOff = /* @__PURE__ */ createAnimatedIcon(TrashOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 5],
      origin: [3, 6],
      run: [
        [0],
        [0.08],
        [0.2, 0, 0, -8],
        [0.32],
        [0.38],
        [0.52, 0, 0, -13],
        [0.66, 0, 0, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.1, 0, 0, -4],
        [0.2, 0, 0, 4],
        [0.32],
        [0.4, 0, 0, 6],
        [0.52, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [4],
      run: [
        [0],
        [0.4],
        [0.52, 0.7, 0.7],
        [0.66, -0.9, -0.9],
        [1],
      ],
      easing: ["linear", "", "", 0.5],
    },
  ],
});
export { TrashOff as TrashOffIcon };
