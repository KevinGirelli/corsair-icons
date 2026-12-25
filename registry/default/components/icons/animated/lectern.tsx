"use client";
// Generated from icons/motion/lectern.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Lectern as LecternStatic } from "@/registry/default/components/icons/lectern";

export const Lectern = /* @__PURE__ */ createAnimatedIcon(LecternStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.24, 0, -1.4],
        [0.56, 0, -1.4],
        [0.76, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, 0, 0, 1, 1.117],
        [0.56, 0, 0, 0, 1, 1.117],
        [0.76, 0, 0, 0, 1, 0.983],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [18, 6],
      run: [
        [0],
        [0.24, 0, -1.4],
        [0.36, 0, -1.4, -6],
        [0.46, 0, -1.4, 5],
        [0.56, 0, -1.4],
        [0.76, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Lectern as LecternIcon };
