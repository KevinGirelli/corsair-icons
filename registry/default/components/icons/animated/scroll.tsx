"use client";
// Generated from icons/motion/scroll.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Scroll as ScrollStatic } from "@/registry/default/components/icons/scroll";

export const Scroll = /* @__PURE__ */ createAnimatedIcon(ScrollStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 3],
      run: [
        [0],
        [0.22, 0, 0, 0, 1.02, 0.9],
        [0.46, 0, 0, 0, 0.99, 1.07],
        [0.64, 0, 0, 0, 1, 0.97],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { Scroll as ScrollIcon };
