"use client";
// Generated from icons/motion/columns-3.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Columns3 as Columns3Static } from "@/registry/default/components/icons/columns-3";

export const Columns3 = /* @__PURE__ */ createAnimatedIcon(Columns3Static, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.18, -2.6],
        [0.32, -2.2],
        [0.54, 1.8],
        [0.64, 1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.22, -1.8],
        [0.32, -1.4],
        [0.5, 2.6],
        [0.64, 2.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.7],
    },
  ],
});
export { Columns3 as Columns3Icon };
