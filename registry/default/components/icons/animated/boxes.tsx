"use client";
// Generated from icons/motion/boxes.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Boxes as BoxesStatic } from "@/registry/default/components/icons/boxes";

export const Boxes = /* @__PURE__ */ createAnimatedIcon(BoxesStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [8, 9, 10, 11],
      run: [
        [0],
        [0.22, 0, -1.4],
        [0.36, 0, -1.4],
        [0.5, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [0, 1, 2, 3],
      run: [
        [0],
        [0.12],
        [0.32, -1.1],
        [0.44, -1.1],
        [0.6, 0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [4, 5, 6, 7],
      run: [
        [0],
        [0.12],
        [0.32, 1.1],
        [0.44, 1.1],
        [0.6, -0.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Boxes as BoxesIcon };
