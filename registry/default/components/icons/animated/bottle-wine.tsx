"use client";
// Generated from icons/motion/bottle-wine.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BottleWine as BottleWineStatic } from "@/registry/default/components/icons/bottle-wine";

export const BottleWine = /* @__PURE__ */ createAnimatedIcon(BottleWineStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [17, 15.5],
      run: [
        [0],
        [0.13, 0, 0, 0, 0.95, 1],
        [0.26],
        [0.38, 0, 0, 0, 0.92, 1],
        [0.5, 0, 0, 0, 0.98, 1],
        [0.6, 0, 0, 0, 0.84, 1],
        [0.75, 0, 0, 0, 1.1, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.13, 0, 0, -2.5],
        [0.26, 0, 0, 2.5],
        [0.38, 0, 0, -4],
        [0.5, 0, 0, 1],
        [0.6, 0, 0, 0, 1.03, 0.95],
        [0.75, 0, -1.1, 6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { BottleWine as BottleWineIcon };
