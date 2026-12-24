"use client";
// Generated from icons/motion/copy.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Copy as CopyStatic } from "@/registry/default/components/icons/copy";

export const Copy = /* @__PURE__ */ createAnimatedIcon(CopyStatic, {
  duration: 400,
  easing: "ease-in-out",
  cycle: 1200,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.4, -1.5, -1.5],
        [0.75, 0.3, 0.3],
        [1],
      ],
    },
  ],
  tone: [0],
});
export { Copy as CopyIcon };
