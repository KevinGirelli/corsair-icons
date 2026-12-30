"use client";
// Generated from icons/motion/virus-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { VirusOff as VirusOffStatic } from "@/registry/default/components/icons/virus-off";

export const VirusOff = /* @__PURE__ */ createAnimatedIcon(VirusOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [12],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 4],
        [0.3, 0, 0, -2],
        [0.45, 0, 0, 5, 0.97],
        [0.6, 0, 0, -2],
        [0.78, 0, 0, -5, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19],
      origin: [12, 12],
      run: [
        [0],
        [0.15, 0, 0, 3],
        [0.3, 0, 0, -2],
        [0.45, 0, 0, 4, 0.99],
        [0.6, 0, 0, 0, 1, 1, 0.6],
        [0.78, 0, 0, -5, 1, 1, 0.45],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
  ],
});
export { VirusOff as VirusOffIcon };
