"use client";
// Generated from icons/motion/grip.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Grip as GripStatic } from "@/registry/default/components/icons/grip";

export const Grip = /* @__PURE__ */ createAnimatedIcon(GripStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.16, 0, 0, 0, 0.75],
        [0.34, 0, 0, 0, 1.25],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0, 4, 5, 6],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.9],
        [0.34, 0, 0, 0, 1.22],
        [0.56, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1, 2, 7, 8],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.97],
        [0.46, 0, 0, 0, 1.18],
        [0.68, 0, 0, 0, 0.96],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Grip as GripIcon };
