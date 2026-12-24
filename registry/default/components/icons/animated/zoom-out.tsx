"use client";
// Generated from icons/motion/zoom-out.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZoomOut as ZoomOutStatic } from "@/registry/default/components/icons/zoom-out";

export const ZoomOut = /* @__PURE__ */ createAnimatedIcon(ZoomOutStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      origin: [21, 21],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.05],
        [0.48, 0, 0, 0, 0.9],
        [0.58, 0, 0, 0, 0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [11, 11],
      run: [
        [0],
        [0.2, 0, 0, 0, 1.15, 1],
        [0.5, 0, 0, 0, 0.5, 1],
        [0.6, 0, 0, 0, 0.5, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { ZoomOut as ZoomOutIcon };
