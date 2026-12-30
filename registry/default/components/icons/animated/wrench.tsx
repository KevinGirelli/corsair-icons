"use client";
// Generated from icons/motion/wrench.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Wrench as WrenchStatic } from "@/registry/default/components/icons/wrench";

export const Wrench = /* @__PURE__ */ createAnimatedIcon(WrenchStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [17.4, 6.6],
      run: [
        [0],
        [0.13, 0, 0, 9],
        [0.24, 0, 0, -3],
        [0.37, 0, 0, 12],
        [0.49, 0, 0, -5],
        [0.66, 0, 0, 15],
        [0.83, 0, 0, -6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.24],
        [0.37, 0, 0, 0, 1.01],
        [0.49, 0, 0, 0, 0.95],
        [0.66, 1.1, 0, 0, 1.03],
        [0.83, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Wrench as WrenchIcon };
