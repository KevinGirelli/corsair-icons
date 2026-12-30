"use client";
// Generated from icons/motion/utensils.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Utensils as UtensilsStatic } from "@/registry/default/components/icons/utensils";

export const Utensils = /* @__PURE__ */ createAnimatedIcon(UtensilsStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [7, 21],
      run: [
        [0],
        [0.09, 0, -1.3],
        [0.18, 0, 0.6],
        [0.38, 0, -1.6],
        [0.48, 0, 0.7],
        [0.7, 0, -2, -4],
        [0.84, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
    {
      parts: [2],
      origin: [20.5, 21],
      run: [
        [0],
        [0.28, 0, -1.3],
        [0.38, 0, 0.6],
        [0.48, 0, -1.6],
        [0.58, 0, 0.7],
        [0.7, 0, -2, 3],
        [0.84, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.5],
    },
  ],
});
export { Utensils as UtensilsIcon };
