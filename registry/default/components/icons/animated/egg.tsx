"use client";
// Generated from icons/motion/egg.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Egg as EggStatic } from "@/registry/default/components/icons/egg";

export const Egg = /* @__PURE__ */ createAnimatedIcon(EggStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, 0, 7],
        [0.23, 0, 0, -1],
        [0.35, 0, 0, -10],
        [0.47, 0, 0, 2],
        [0.6, 0, 0, 0.5],
        [0.76, 0, 0, 13],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0.5],
        [0.23],
        [0.35, -0.7],
        [0.47],
        [0.6, 0, 0, 0, 1.02, 0.98],
        [0.76, 1, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Egg as EggIcon };
