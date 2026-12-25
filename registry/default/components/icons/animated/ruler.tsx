"use client";
// Generated from icons/motion/ruler.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Ruler as RulerStatic } from "@/registry/default/components/icons/ruler";

export const Ruler = /* @__PURE__ */ createAnimatedIcon(RulerStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4],
      origin: [5, 5],
      run: [
        [0],
        [0.18, 0, 0, 7],
        [0.28, 0, 0, 7],
        [0.4, 0, 0, -6],
        [0.54, 0, 0, 4.5],
        [0.68, 0, 0, -3],
        [0.82, 0, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { Ruler as RulerIcon };
