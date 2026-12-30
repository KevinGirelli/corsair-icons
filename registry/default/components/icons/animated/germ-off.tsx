"use client";
// Generated from icons/motion/germ-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GermOff as GermOffStatic } from "@/registry/default/components/icons/germ-off";

export const GermOff = /* @__PURE__ */ createAnimatedIcon(GermOffStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [7],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, -2],
        [0.21, 0, 0, 1.5],
        [0.33, 0, 0, -2.5],
        [0.45, 0, 0, 2],
        [0.62, 0, 0, -1, 0.96],
        [0.8, 0, 0, -2.5, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      parts: [0, 2, 5, 8, 9],
      origin: [16, 8],
      run: [
        [0],
        [0.21, 0.4, -0.4],
        [0.45, 0.5, -0.5],
        [0.62, 0.3, -0.3],
        [0.8, 0.8, -0.8, 0, 1, 1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3, 4, 6, 10, 11, 12],
      origin: [8, 16],
      run: [
        [0],
        [0.21, -0.4, 0.4],
        [0.45, -0.5, 0.5],
        [0.62, -0.3, 0.3],
        [0.8, -0.8, 0.8, 0, 1, 1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1],
      origin: [13, 15],
      run: [
        [0],
        [0.62],
        [0.8, 0, 0, 0, 1, 1, 0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { GermOff as GermOffIcon };
