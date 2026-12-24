"use client";
// Generated from icons/motion/import.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Import as ImportStatic } from "@/registry/default/components/icons/import";

export const Import = /* @__PURE__ */ createAnimatedIcon(ImportStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 3],
      run: [
        [0],
        [0.24, 0, -1.8, 0, 1, 0.9],
        [0.46, 0, 2.4, 0, 1, 0.908],
        [0.58, 0, 2.4, 0, 1, 0.908],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [1],
      origin: [12, 15],
      run: [
        [0],
        [0.24, 0, -3],
        [0.46, 0, 1.3, 0, 0.9, 1],
        [0.58, 0, 1.3, 0, 0.9, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 19],
      run: [
        [0],
        [0.24, 0, 0, 0, 1.04, 1],
        [0.42, 0, 0, 0, 1.04, 1],
        [0.58, 0, 0, 0, 0.91, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Import as ImportIcon };
