"use client";
// Generated from icons/motion/radio.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Radio as RadioStatic } from "@/registry/default/components/icons/radio";

export const Radio = /* @__PURE__ */ createAnimatedIcon(RadioStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [4],
      run: [
        [0],
        [0.14, -1.3],
        [0.34, -0.6],
        [0.5, 1.3],
        [0.68, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.08],
        [0.24, -1.3],
        [0.44],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.12],
        [0.3, -1.6],
        [0.52],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.42],
        [0.58, 1.3],
        [0.74, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.46],
        [0.64, 1.6],
        [0.8, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Radio as RadioIcon };
