"use client";
// Generated from icons/motion/archive.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Archive as ArchiveStatic } from "@/registry/default/components/icons/archive";

export const Archive = /* @__PURE__ */ createAnimatedIcon(ArchiveStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 8],
      run: [
        [0],
        [0.2, 0, -1.6, -4],
        [0.42, 0, -1.6, -4],
        [0.56, 0, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.12],
        [0.26, 0, -1.2],
        [0.5, 0, 3],
        [0.62, 0, 2.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 21],
      run: [
        [0],
        [0.46],
        [0.6, 0, 0, 0, 1.03, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Archive as ArchiveIcon };
