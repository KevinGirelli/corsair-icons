"use client";
// Generated from icons/motion/beef.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Beef as BeefStatic } from "@/registry/default/components/icons/beef";

export const Beef = /* @__PURE__ */ createAnimatedIcon(BeefStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12.5, 8.5],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.05],
        [0.23],
        [0.35, 0, 0, 0, 1.06],
        [0.46, 0, 0, 0, 0.94],
        [0.59, 0, 0, 0, 0.84],
        [0.75, 0, 0, 0, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.23, 0, 0, 3],
        [0.35, 0, 0, -3],
        [0.46, 0, 0, 4],
        [0.59, 0, 0, -8, 0.96],
        [0.75, 0, 0, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.12, 0, -0.4, 2],
        [0.23, 0, 0, -2],
        [0.35, 0, -0.7, 3],
        [0.46, 0, 0, -3],
        [0.59, 0, 0.5],
        [0.75, 0, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Beef as BeefIcon };
