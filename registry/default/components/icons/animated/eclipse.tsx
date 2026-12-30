"use client";
// Generated from icons/motion/eclipse.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Eclipse as EclipseStatic } from "@/registry/default/components/icons/eclipse";

export const Eclipse = /* @__PURE__ */ createAnimatedIcon(EclipseStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.17, 0, 0, -14],
        [0.33, 0, 0, -11],
        [0.5, 0, 0, -32],
        [0.66, 0, 0, -28],
        [0.84, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.17, 0, 0, 0, 0.98],
        [0.33, 0, 0, 0, 0.99],
        [0.5, 0, 0, 0, 0.94],
        [0.66, 0, 0, 0, 0.95],
        [0.84, 0, -1, 0, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { Eclipse as EclipseIcon };
