"use client";
// Generated from icons/motion/pickaxe.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pickaxe as PickaxeStatic } from "@/registry/default/components/icons/pickaxe";

export const Pickaxe = /* @__PURE__ */ createAnimatedIcon(PickaxeStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [4, 20],
      run: [
        [0],
        [0.12, 0, 0, -5],
        [0.23, 0, 0.5, 5],
        [0.35, 0, 0, -6.5],
        [0.46, 0, 0.7, 6],
        [0.57, 0, 0, 4],
        [0.7, 0, -1, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [11.4, 9.2],
      run: [
        [0],
        [0.23, 0, 0, -5],
        [0.35, 0, 0, -1],
        [0.46, 0, 0, -7],
        [0.57, 0, 0, -4],
        [0.71],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [14.8, 12.6],
      run: [
        [0],
        [0.23, 0, 0, 5],
        [0.35, 0, 0, 1],
        [0.46, 0, 0, 7],
        [0.57, 0, 0, 4],
        [0.72],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Pickaxe as PickaxeIcon };
