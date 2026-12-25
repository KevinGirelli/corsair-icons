"use client";
// Generated from icons/motion/pointer-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PointerOff as PointerOffStatic } from "@/registry/default/components/icons/pointer-off";

export const PointerOff = /* @__PURE__ */ createAnimatedIcon(PointerOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, -1.8],
        [0.4, 0, -1.8],
        [0.54, 0, 1.7],
        [0.65, 0, 1.4, -7],
        [0.77, 0, 0.8, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 1, 2],
      run: [
        [0],
        [0.14],
        [0.2, 0.778, -0.778],
        [0.26, 0.071, -0.071],
        [0.32, 0.778, -0.778],
        [0.38, 0.071, -0.071],
        [0.46, 0.636, -0.636],
        [1],
      ],
      easing: ["linear", "linear", "", "", "", "", 0.5],
    },
    {
      parts: [3, 4],
      run: [
        [0],
        [0.14],
        [0.2, -0.778, 0.778],
        [0.26, -0.071, 0.071],
        [0.32, -0.778, 0.778],
        [0.38, -0.071, 0.071],
        [0.46, -0.636, 0.636],
        [1],
      ],
      easing: ["linear", "linear", "", "", "", "", 0.5],
    },
    {
      parts: [5],
      run: [
        [0],
        [0.14],
        [0.2, 0.8, 0.8],
        [0.26, -0.8, -0.8],
        [0.32, 0.8, 0.8],
        [0.38, -0.8, -0.8],
        [1],
      ],
      easing: ["linear", "linear", "", "", "", 0.5],
    },
  ],
});
export { PointerOff as PointerOffIcon };
