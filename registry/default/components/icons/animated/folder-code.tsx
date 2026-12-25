"use client";
// Generated from icons/motion/folder-code.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FolderCode as FolderCodeStatic } from "@/registry/default/components/icons/folder-code";

export const FolderCode = /* @__PURE__ */ createAnimatedIcon(FolderCodeStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [8, 13],
      run: [
        [0],
        [0.18, 0.6, 0, 0, 0.86, 1.06],
        [0.4, -2.4],
        [0.6, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [16, 13],
      run: [
        [0],
        [0.18, -0.6, 0, 0, 0.86, 1.06],
        [0.4, 2.4],
        [0.6, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 13],
      run: [
        [0],
        [0.26],
        [0.44, 0, 0, 0, 1.08, 0.96],
        [0.64, 0, 0, 0, 0.98, 1.01],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { FolderCode as FolderCodeIcon };
