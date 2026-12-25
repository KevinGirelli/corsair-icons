"use client";
// Generated from icons/motion/folder-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderMinus as FolderMinusStatic } from "@/registry/default/components/icons/folder-minus";

export const FolderMinus = /* @__PURE__ */ createAnimatedIcon(FolderMinusStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [9, 13],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.38, 1],
        [0.46, 0, 0, 0, 1.22, 1],
        [0.64, 0, 0, 0, 0.95, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.06],
        [0.28, 0, 0, 0, 0.9, 1.02],
        [0.52, 0, 0, 0, 1.05, 0.99],
        [0.7, 0, 0, 0, 0.99, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FolderMinus as FolderMinusIcon };
