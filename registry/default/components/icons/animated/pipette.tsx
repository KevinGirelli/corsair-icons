"use client";
// Generated from icons/motion/pipette.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pipette as PipetteStatic } from "@/registry/default/components/icons/pipette";

export const Pipette = /* @__PURE__ */ createAnimatedIcon(PipetteStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.16, 1.3, -1.3],
        [0.32, -0.9, 0.9],
        [0.56, -0.9, 0.9],
        [0.74, 1.5, -1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [13.5, 10.5],
      run: [
        [0],
        [0.28],
        [0.424, -1, 1],
        [0.5104, -1, 1],
        [0.6544, 0.5, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
  ],
});
export { Pipette as PipetteIcon };
