"use client";
// Generated from icons/motion/scroll-text.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ScrollText as ScrollTextStatic } from "@/registry/default/components/icons/scroll-text";

export const ScrollText = /* @__PURE__ */ createAnimatedIcon(ScrollTextStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [1],
      run: [
        [0],
        [0.172, 0, -1.2, 0, 1, 1, 0],
        [0.2752, 0, 1.6, 0, 1, 1, 0],
        [0.516, 0, -0.3],
        [0.86],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12],
        [0.292, 0, -1.2, 0, 1, 1, 0],
        [0.3952, 0, 1.6, 0, 1, 1, 0],
        [0.636, 0, -0.3],
        [0.98],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 21],
      run: [
        [0],
        [0.18, 0, 0, 0, 1.02, 0.92],
        [0.48, 0, 0, 0, 0.99, 1.03],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ScrollText as ScrollTextIcon };
