"use client";
// Generated from icons/motion/mouth-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MouthOff as MouthOffStatic } from "@/registry/default/components/icons/mouth-off";

export const MouthOff = /* @__PURE__ */ createAnimatedIcon(MouthOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 3],
      origin: [22, 12],
      run: [
        [0],
        [0.14, 0.5, -1.1, 5],
        [0.28, 0, -0.2],
        [0.42, 0.5, -1.4, 7],
        [0.54, 0.5, -1.1, 5],
        [0.68, 0, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1, 2, 4],
      origin: [2, 12],
      run: [
        [0],
        [0.34],
        [0.5, -0.5, 1.1, 3],
        [0.62, -0.4, 0.9, 2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
  ],
});
export { MouthOff as MouthOffIcon };
