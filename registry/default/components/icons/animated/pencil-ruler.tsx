"use client";
// Generated from icons/motion/pencil-ruler.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PencilRuler as PencilRulerStatic } from "@/registry/default/components/icons/pencil-ruler";

export const PencilRuler = /* @__PURE__ */ createAnimatedIcon(PencilRulerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [4, 5],
      run: [
        [0],
        [0.16, 1.626, -1.626],
        [0.26, 1.414, -1.414],
        [0.42, -0.141, 0.141],
        [0.58, 1.98, -1.98],
        [0.7, 1.202, -1.202],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, -6],
        [0.42, 0, 0, 6],
        [0.6, 0, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { PencilRuler as PencilRulerIcon };
