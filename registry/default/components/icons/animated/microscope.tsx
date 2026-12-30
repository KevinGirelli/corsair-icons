"use client";
// Generated from icons/motion/microscope.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Microscope as MicroscopeStatic } from "@/registry/default/components/icons/microscope";

export const Microscope = /* @__PURE__ */ createAnimatedIcon(MicroscopeStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [3, 4, 5],
      origin: [10, 8],
      run: [
        [0],
        [0.14, 0, 0.45],
        [0.29, 0, -1],
        [0.44, 0, 0.4],
        [0.58, 0, -0.7],
        [0.7, 0, 0.3],
        [0.84, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [10, 18],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.94, 1],
        [0.29, 0, 0, 0, 1.05, 1],
        [0.44, 0, 0, 0, 0.9, 1],
        [0.58, 0, 0, 0, 1.03, 1],
        [0.78, 0, 0, 0, 1.12, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.29, 0, 0, -1.5],
        [0.44, 0, 0, 1.5],
        [0.58],
        [0.78, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Microscope as MicroscopeIcon };
