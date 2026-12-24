"use client";
// Generated from icons/motion/zoom-in.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ZoomIn as ZoomInStatic } from "@/registry/default/components/icons/zoom-in";

export const ZoomIn = /* @__PURE__ */ createAnimatedIcon(ZoomInStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      origin: [21, 21],
      run: [
        [0],
        [0.2, 0, 0, 0, 0.93],
        [0.48, 0, 0, 0, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [11, 11],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.72],
        [0.54, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { ZoomIn as ZoomInIcon };
