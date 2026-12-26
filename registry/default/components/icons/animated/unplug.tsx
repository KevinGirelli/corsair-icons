"use client";
// Generated from icons/motion/unplug.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Unplug as UnplugStatic } from "@/registry/default/components/icons/unplug";

export const Unplug = /* @__PURE__ */ createAnimatedIcon(UnplugStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1, 2, 3, 4],
      origin: [2, 22],
      run: [
        [0],
        [0.16, 1.1, -1.1],
        [0.26, 1.1, -1.1, 4],
        [0.35, 1.1, -1.1, -4],
        [0.44, 1.1, -1.1, 4],
        [0.56, 1.1, -1.1],
        [0.74, -0.8, 0.8, 0, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [5, 0],
      origin: [22, 2],
      run: [
        [0],
        [0.22],
        [0.4, 0.4, -0.4, 12],
        [0.66, 0.4, -0.4, 12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { Unplug as UnplugIcon };
