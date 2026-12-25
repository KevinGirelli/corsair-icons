"use client";
// Generated from icons/motion/mic-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MicOff as MicOffStatic } from "@/registry/default/components/icons/mic-off";

export const MicOff = /* @__PURE__ */ createAnimatedIcon(MicOffStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [4],
      origin: [2, 2],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.24, 0, 0, 0, 0.15, 0.15, 0],
        [0.26, 0, 0, 0, 0.2],
        [0.42],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [1, 5],
      run: [
        [0],
        [0.1, 0, -1.1],
        [0.2, 0, 0.5],
        [0.3, 0, -0.8],
        [0.4],
        [0.54, 0, 1.1],
        [0.7, 0, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 2, 3],
      run: [
        [0],
        [0.42],
        [0.56, 0, 1.1],
        [0.76, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { MicOff as MicOffIcon };
