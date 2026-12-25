"use client";
// Generated from icons/motion/save-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SaveOff as SaveOffStatic } from "@/registry/default/components/icons/save-off";

export const SaveOff = /* @__PURE__ */ createAnimatedIcon(SaveOffStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 1.8],
        [0.23, 0, 0.9, 3],
        [0.33, 0, 1.8, -3],
        [0.43, 0, 0.9, 3],
        [0.52, 0, 1.9],
        [0.68, 0, -1.4, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 5],
      run: [
        [0],
        [0.52],
        [0.68, 0.919, -0.919],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2, 4],
      run: [
        [0],
        [0.52],
        [0.68, -0.849, 0.849],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SaveOff as SaveOffIcon };
