"use client";
// Generated from icons/motion/bean.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Bean as BeanStatic } from "@/registry/default/components/icons/bean";

export const Bean = /* @__PURE__ */ createAnimatedIcon(BeanStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [9, 21],
      run: [
        [0],
        [0.12, 0, 0, -4, 0.98],
        [0.24, 0, 0, 3],
        [0.36, 0, 0, -6, 0.97],
        [0.48, 0, 0, 4],
        [0.61, 0, 0, -2, 0.92],
        [0.77, 0, 0, 9, 1.02],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.12, 0, 0.3],
        [0.24, 0, -0.3],
        [0.36, 0, 0.4],
        [0.48, 0, -0.5],
        [0.61, 0, 0.4],
        [0.77, 0, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Bean as BeanIcon };
