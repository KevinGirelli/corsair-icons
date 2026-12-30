"use client";
// Generated from icons/motion/drumstick.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Drumstick as DrumstickStatic } from "@/registry/default/components/icons/drumstick";

export const Drumstick = /* @__PURE__ */ createAnimatedIcon(DrumstickStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [9.8, 14.2],
      run: [
        [0],
        [0.1, 0, 0, -5],
        [0.2, 0, 0, 4],
        [0.31, 0, 0, -6],
        [0.42, 0, 0, 6],
        [0.56, 0, 0, 8],
        [0.73, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [9.8, 14.2],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.02],
        [0.2, 0, 0, 0, 0.98],
        [0.31, 0, 0, 0, 1.03],
        [0.42, 0, 0, 0, 0.96],
        [0.56, 0, 0, 0, 0.91],
        [0.73, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.1, -0.7, 0.7],
        [0.2, 0.6, -0.6],
        [0.31, -1, 1],
        [0.42, 0.9, -0.9],
        [0.56, 0, 0, -3],
        [0.73, 0, 0, 6.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Drumstick as DrumstickIcon };
