"use client";
// Generated from icons/motion/bandage.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bandage as BandageStatic } from "@/registry/default/components/icons/bandage";

export const Bandage = /* @__PURE__ */ createAnimatedIcon(BandageStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 6],
      origin: [21, 17],
      run: [
        [0],
        [0.12, 0, 0, 2, 0.97, 1],
        [0.25, 0, 0, 0.5],
        [0.39, 0, 0, 4, 0.94, 1],
        [0.52, 0, 0, 2],
        [0.63, 0, 0, 2],
        [0.76, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.52],
        [0.58, 0, 0.4],
        [0.63, 0, 0.6],
        [0.76, 0.6, -1.4],
        [0.88, 0, 0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { Bandage as BandageIcon };
