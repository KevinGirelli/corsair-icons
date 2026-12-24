"use client";
// Generated from icons/motion/pencil.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pencil as PencilStatic } from "@/registry/default/components/icons/pencil";

export const Pencil = /* @__PURE__ */ createAnimatedIcon(PencilStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [19, 5],
      run: [
        [0],
        [0.13, 0, 0, 6],
        [0.27, 0, 0, -7],
        [0.39, 0, 0, 4],
        [0.51, 0, 0, -6],
        [0.62, 0, 0, 3],
        [0.73, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Pencil as PencilIcon };
