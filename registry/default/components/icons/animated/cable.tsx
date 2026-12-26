"use client";
// Generated from icons/motion/cable.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Cable as CableStatic } from "@/registry/default/components/icons/cable";

export const Cable = /* @__PURE__ */ createAnimatedIcon(CableStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4, 5, 6],
      origin: [5, 10],
      run: [
        [0],
        [0.08, 0, 0, -10],
        [0.16, 0, 0, 10],
        [0.24, 0, 0, -10],
        [0.32, 0, 0, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.18],
        [0.27, 0, 0, 0, 1, 0.82],
        [0.36, 0, 0, 0, 1, 0.96],
        [0.45, 0, 0, 0, 1, 0.82],
        [0.72, 0, 0, 0, 1, 0.92],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 3],
      origin: [19, 14],
      run: [
        [0],
        [0.44],
        [0.54, 0, 0, -11],
        [0.64, 0, 0, 11],
        [0.72, 0, 0, -7],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Cable as CableIcon };
