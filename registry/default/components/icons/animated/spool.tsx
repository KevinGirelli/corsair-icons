"use client";
// Generated from icons/motion/spool.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Spool as SpoolStatic } from "@/registry/default/components/icons/spool";

export const Spool = /* @__PURE__ */ createAnimatedIcon(SpoolStatic, {
  duration: 675,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2025,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.11, 0, 0, 0, 0.93, 1],
        [0.22, 0, 0, 0, 1.02, 1],
        [0.34, 0, 0, 0, 0.9, 1],
        [0.45, 0, 0, 0, 1.02, 1],
        [0.56, 0, 0, 0, 1.05, 0.9],
        [0.7, 0, 0, 0, 0.92, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.11, 0.8, 0, 2],
        [0.22, 0.3],
        [0.34, 1.2, 0, 4],
        [0.45, 0.5],
        [0.56, -0.8, 0, -3],
        [0.7, 1, -0.3, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Spool as SpoolIcon };
