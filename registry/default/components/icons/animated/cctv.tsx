"use client";
// Generated from icons/motion/cctv.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cctv as CctvStatic } from "@/registry/default/components/icons/cctv";

export const Cctv = /* @__PURE__ */ createAnimatedIcon(CctvStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 4],
      origin: [9, 15],
      run: [
        [0],
        [0.14, 0, 0, -9],
        [0.32, 0, 0, 7],
        [0.44, 0, 0, -9],
        [0.72, 0, 0, -9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.7],
    },
    {
      parts: [0],
      origin: [9, 15],
      run: [
        [0],
        [0.14, 0, 0, -9],
        [0.32, 0, 0, 7],
        [0.44, 0, 0, -9],
        [0.53, 0, 0.4, -9, 1.12, 1],
        [0.62, 0.3, 0.1, -9],
        [0.72, -0.1, 0.48, -9, 1.15, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { Cctv as CctvIcon };
