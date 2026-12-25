"use client";
// Generated from icons/motion/grid-2x2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Grid2x2 as Grid2x2Static } from "@/registry/default/components/icons/grid-2x2";

export const Grid2x2 = /* @__PURE__ */ createAnimatedIcon(Grid2x2Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0, 0, 0, -90],
        [0.12, 0, 0, -98],
        [0.6, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.44],
        [0.58, 0, 0, 6],
        [0.78, 0, 0, -1.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Grid2x2 as Grid2x2Icon };
