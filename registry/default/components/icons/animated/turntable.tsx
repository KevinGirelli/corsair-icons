"use client";
// Generated from icons/motion/turntable.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Turntable as TurntableStatic } from "@/registry/default/components/icons/turntable";

export const Turntable = /* @__PURE__ */ createAnimatedIcon(TurntableStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 8],
      run: [
        [0],
        [0.18, 0, 0, -9],
        [0.36, 0, 0, 8],
        [0.72, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.36],
        [0.46, -1.1],
        [0.56, 0.3],
        [0.66, -1],
        [0.76, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.36],
        [0.46, -1.8, 0.4],
        [0.56, 0.9, -0.3],
        [0.66, -1.6, 0.3],
        [0.76, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Turntable as TurntableIcon };
