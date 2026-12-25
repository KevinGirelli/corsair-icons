"use client";
// Generated from icons/motion/grid-2x2-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Grid2x2Check as Grid2x2CheckStatic } from "@/registry/default/components/icons/grid-2x2-check";

export const Grid2x2Check = /* @__PURE__ */ createAnimatedIcon(Grid2x2CheckStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [18, 21],
      run: [
        [0],
        [0.22, 0.6, 0.4, -36],
        [0.36, 0.6, 0.4, -36],
        [0.48, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.4],
        [0.52, -0.6, -1.6],
        [0.7, 0, 0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Grid2x2Check as Grid2x2CheckIcon };
