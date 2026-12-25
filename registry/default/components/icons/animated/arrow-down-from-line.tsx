"use client";
// Generated from icons/motion/arrow-down-from-line.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDownFromLine as ArrowDownFromLineStatic } from "@/registry/default/components/icons/arrow-down-from-line";

export const ArrowDownFromLine = /* @__PURE__ */ createAnimatedIcon(ArrowDownFromLineStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 7],
      run: [
        [0],
        [0.16, 0, 0.9, 0, 1, 1.057],
        [0.26, 0, 0.4, 0, 1, 1.007],
        [0.42, 0, 1.5, 0, 1, 1.079],
        [0.56, 0, 3.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [2],
      origin: [12, 21],
      run: [
        [0],
        [0.16, 0, 1.7, 0, 0.92, 1],
        [0.26, 0, 0.5],
        [0.42, 0, 2.6, 0, 0.88, 1],
        [0.56, 0, 3.4, 0, 0.84, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.16, 0, 1],
        [0.26, 0, 0.4],
        [0.42, 0, 1.9],
        [0.52, 0, -2],
        [0.7, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
  ],
});
export { ArrowDownFromLine as ArrowDownFromLineIcon };
