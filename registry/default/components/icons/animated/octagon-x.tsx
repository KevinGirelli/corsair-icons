"use client";
// Generated from icons/motion/octagon-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { OctagonX as OctagonXStatic } from "@/registry/default/components/icons/octagon-x";

export const OctagonX = /* @__PURE__ */ createAnimatedIcon(OctagonXStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0.9, 0, 0, 0.95, 1],
        [0.36, -1.1, 0, 0, 0.95, 1],
        [0.54, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 2.3, 0, 0, 0.82, 1],
        [0.38, -2.3, 0, 0, 0.82, 1],
        [0.56, 1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { OctagonX as OctagonXIcon };
