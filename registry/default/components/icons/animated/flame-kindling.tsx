"use client";
// Generated from icons/motion/flame-kindling.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FlameKindling as FlameKindlingStatic } from "@/registry/default/components/icons/flame-kindling";

export const FlameKindling = /* @__PURE__ */ createAnimatedIcon(FlameKindlingStatic, {
  duration: 1300,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 15],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.03, 0.95],
        [0.26, 0, 0, 0, 0.98, 1.03],
        [0.42, 0, 0, 0, 1.05, 0.92],
        [0.55, 0, 0, 0, 0.97, 1.04],
        [0.74, 0, 0, -4, 0.95, 1.12],
        [0.88, 0, 0, 2, 1.02, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [1, 2],
      origin: [12, 20],
      run: [
        [0],
        [0.14, 0, 0.3],
        [0.26],
        [0.42, 0, 0.5],
        [0.55],
        [0.74, 0, 1, 0, 1.03, 0.95],
        [0.88, 0, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { FlameKindling as FlameKindlingIcon };
