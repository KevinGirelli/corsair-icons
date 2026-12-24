"use client";
// Generated from icons/motion/copy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Copy as CopyStatic } from "@/registry/default/components/icons/copy";

export const Copy = /* @__PURE__ */ createAnimatedIcon(CopyStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [15, 15],
      run: [
        [0],
        [0.34, -6, -6],
        [0.42, -6, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [9, 9],
      run: [
        [0],
        [0.28],
        [0.352, -0.8, -0.8],
        [0.5248, -1.3, -1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
  tone: [0],
});
export { Copy as CopyIcon };
