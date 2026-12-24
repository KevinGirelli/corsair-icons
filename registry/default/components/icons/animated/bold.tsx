"use client";
// Generated from icons/motion/bold.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bold as BoldStatic } from "@/registry/default/components/icons/bold";

export const Bold = /* @__PURE__ */ createAnimatedIcon(BoldStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      origin: [12, 20],
      run: [
        [0],
        [0.26, 0, -1.2, 0, 0.87, 1.05],
        [0.5, 0, 0, 0, 1.2, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Bold as BoldIcon };
