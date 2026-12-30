"use client";
// Generated from icons/motion/kazakh-tenge.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { KazakhTenge as KazakhTengeStatic } from "@/registry/default/components/icons/kazakh-tenge";

export const KazakhTenge = /* @__PURE__ */ createAnimatedIcon(KazakhTengeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 4],
      run: [
        [0],
        [0.13, 0, -1, 5],
        [0.26, 0, 0.2],
        [0.4, 0, -1.4, -8],
        [0.53, 0, 0.2],
        [0.7, 0, -0.9, 3],
        [0.86, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12, 20],
      run: [
        [0],
        [0.13, 0, 0, 2],
        [0.26, 0, 0, 0, 1, 0.98],
        [0.4, 0, 0, -3],
        [0.53, 0, 0, 0, 1, 0.98],
        [0.7, 0, 0, 0, 1.04, 0.9],
        [0.86, 0, 0, 0, 1, 1.01],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { KazakhTenge as KazakhTengeIcon };
