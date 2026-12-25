"use client";
// Generated from icons/motion/circle-arrow-left.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleArrowLeft as CircleArrowLeftStatic } from "@/registry/default/components/icons/circle-arrow-left";

export const CircleArrowLeft = /* @__PURE__ */ createAnimatedIcon(CircleArrowLeftStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [8, 12],
      run: [
        [0],
        [0.14, 1.4, 0, 15],
        [0.28, 0.4, 0, -15],
        [0.44, -2.4, 0, 5],
        [0.56, -0.4, 0, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.4],
        [0.5, -1.4],
        [0.64, 0.6],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.36],
    },
  ],
});
export { CircleArrowLeft as CircleArrowLeftIcon };
