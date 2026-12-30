"use client";
// Generated from icons/motion/blender.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Blender as BlenderStatic } from "@/registry/default/components/icons/blender";

export const Blender = /* @__PURE__ */ createAnimatedIcon(BlenderStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 8],
      run: [
        [0],
        [0.09, 0, 0, -2, 1, 0.85],
        [0.18, 0, 0, 2, 1, 1.1],
        [0.28, 0, 0, -3, 1, 0.8],
        [0.38, 0, 0, 3, 1, 1.12],
        [0.5, 0, 0, 0, 1, 0.8],
        [0.65, 0, 0, 0, 1, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [5],
      origin: [12, 18],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.85],
        [0.18],
        [0.28, 0, 0, 0, 0.82],
        [0.38],
        [0.5, 0, 0, 0, 0.8],
        [0.66, 0, 0, 0, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.09, 0, 0, -1.2],
        [0.18, 0, 0, 1.4],
        [0.28, 0, 0, -2],
        [0.38, 0, 0, 2.4],
        [0.5, 0, 0, 0, 1.03, 0.95],
        [0.65, 0, -1.2, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Blender as BlenderIcon };
