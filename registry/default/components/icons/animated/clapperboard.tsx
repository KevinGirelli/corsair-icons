"use client";
// Generated from icons/motion/clapperboard.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clapperboard as ClapperboardStatic } from "@/registry/default/components/icons/clapperboard";

export const Clapperboard = /* @__PURE__ */ createAnimatedIcon(ClapperboardStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 3],
      origin: [3, 11],
      run: [
        [0],
        [0.22, 0, 0, -11.5],
        [0.4, 0, 0, 13.5],
        [0.56, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.36],
        [0.48, 0, 1.4],
        [0.68, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Clapperboard as ClapperboardIcon };
