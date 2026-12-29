"use client";
// Generated from icons/motion/mouth.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mouth as MouthStatic } from "@/registry/default/components/icons/mouth";

export const Mouth = /* @__PURE__ */ createAnimatedIcon(MouthStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 13],
      run: [
        [0],
        [0.11, 0, 0, 0, 1, 0.86],
        [0.22, 1.4, 0, 0, 1, 0.86],
        [0.34, -1.4, 0, 0, 1, 0.86],
        [0.45, 1.2, 0, 0, 1, 0.86],
        [0.56, 0, 0, 0, 1, 0.84],
        [0.68, 0, 0, 0, 0.93, 1.12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Mouth as MouthIcon };
