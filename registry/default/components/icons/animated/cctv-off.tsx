"use client";
// Generated from icons/motion/cctv-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CctvOff as CctvOffStatic } from "@/registry/default/components/icons/cctv-off";

export const CctvOff = /* @__PURE__ */ createAnimatedIcon(CctvOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3, 5],
      origin: [9, 15],
      run: [
        [0],
        [0.14, 0, 0, 4],
        [0.2, 0, 0, 3],
        [0.34, 0, 0, 9],
        [0.42, 0, 0, -8],
        [0.56, 0, 0, -8],
        [0.72, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
  ],
});
export { CctvOff as CctvOffIcon };
