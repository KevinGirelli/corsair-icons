"use client";
// Generated from icons/motion/grid-2x2-x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Grid2x2X as Grid2x2XStatic } from "@/registry/default/components/icons/grid-2x2-x";

export const Grid2x2X = /* @__PURE__ */ createAnimatedIcon(Grid2x2XStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [19, 19],
      run: [
        [0],
        [0.28, 2.6, 0, 90],
        [0.38, 2.6, 0, 90],
        [0.56, -1, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.52],
        [0.62, -1.7],
        [0.78, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Grid2x2X as Grid2x2XIcon };
