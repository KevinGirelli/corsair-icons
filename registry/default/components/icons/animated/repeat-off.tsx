"use client";
// Generated from icons/motion/repeat-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RepeatOff as RepeatOffStatic } from "@/registry/default/components/icons/repeat-off";

export const RepeatOff = /* @__PURE__ */ createAnimatedIcon(RepeatOffStatic, {
  duration: 760,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2280,
  rests: true,
  tracks: [
    {
      parts: [0, 4],
      run: [
        [0],
        [0.2, 2.2],
        [0.25, -0.8],
        [0.43, 2.2],
        [0.48, -0.8],
        [0.66, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.36],
    },
    {
      parts: [1, 6],
      run: [
        [0],
        [0.2, -2.2],
        [0.25],
        [0.43, -2.2],
        [0.48],
        [0.66, -2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.19],
        [0.25, -1, -1],
        [0.34],
        [0.42],
        [0.48, -1, -1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { RepeatOff as RepeatOffIcon };
