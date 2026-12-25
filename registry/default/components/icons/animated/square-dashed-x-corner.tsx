"use client";
// Generated from icons/motion/square-dashed-x-corner.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareDashedXCorner as SquareDashedXCornerStatic } from "@/registry/default/components/icons/square-dashed-x-corner";

export const SquareDashedXCorner = /* @__PURE__ */ createAnimatedIcon(SquareDashedXCornerStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [18.5, 18.5],
      run: [
        [0, 0, 0, -90],
        [0.18, 0, 0, -104],
        [0.46, 0, 0, 12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0, 2, 4, 5, 6, 7, 8, 9, 10],
      origin: [3, 3],
      run: [
        [0],
        [0.2],
        [0.42, 0, 0, 0, 0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { SquareDashedXCorner as SquareDashedXCornerIcon };
