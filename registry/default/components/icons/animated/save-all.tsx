"use client";
// Generated from icons/motion/save-all.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SaveAll as SaveAllStatic } from "@/registry/default/components/icons/save-all";

export const SaveAll = /* @__PURE__ */ createAnimatedIcon(SaveAllStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3],
      origin: [14, 18],
      run: [
        [0],
        [0.13, 0, 0, 6],
        [0.3, 0, 0, 5],
        [0.42],
        [0.55, 0, -2.4],
        [0.66, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [10, 22],
      run: [
        [0],
        [0.15],
        [0.28, 0, 0, 6],
        [0.42],
        [0.56],
        [0.7, 0, -1.2],
        [1],
      ],
      easing: ["linear", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SaveAll as SaveAllIcon };
