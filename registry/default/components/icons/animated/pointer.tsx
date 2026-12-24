"use client";
// Generated from icons/motion/pointer.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pointer as PointerStatic } from "@/registry/default/components/icons/pointer";

export const Pointer = /* @__PURE__ */ createAnimatedIcon(PointerStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      origin: [14, 22],
      run: [
        [0],
        [0.22, 0, 1.4, 5],
        [0.44, 0, -1.2, -2],
        [0.54, 0, -1.2, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [3],
      origin: [8, 14],
      run: [
        [0],
        [0.3],
        [0.454, 0, 0, 0, 1, 0.84],
        [0.538, 0, 0, 0, 1, 0.84],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [14, 12],
      run: [
        [0],
        [0.2],
        [0.438, 0, 1.2],
        [0.536, 0, 1.2],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [14, 12],
      run: [
        [0],
        [0.28],
        [0.518, 0, 1.2],
        [0.616, 0, 1.2],
        [0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { Pointer as PointerIcon };
