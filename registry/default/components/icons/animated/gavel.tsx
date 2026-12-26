"use client";
// Generated from icons/motion/gavel.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gavel as GavelStatic } from "@/registry/default/components/icons/gavel";

export const Gavel = /* @__PURE__ */ createAnimatedIcon(GavelStatic, {
  duration: 750,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: [3, 21],
      run: [
        [0],
        [0.08, 0, 0, -6],
        [0.15, 0, 0, 4],
        [0.23, 0, 0, -6],
        [0.3, 0, 0, 4],
        [0.52, 0, 0, -15],
        [0.63, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
  ],
});
export { Gavel as GavelIcon };
