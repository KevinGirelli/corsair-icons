"use client";
// Generated from icons/motion/line-dot-right-horizontal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { LineDotRightHorizontal as LineDotRightHorizontalStatic } from "@/registry/default/components/icons/line-dot-right-horizontal";

export const LineDotRightHorizontal = /* @__PURE__ */ createAnimatedIcon(LineDotRightHorizontalStatic, {
  duration: 575,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1725,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [3, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1.08, 1],
        [0.28, 0, 0, 0, 0.94, 1],
        [0.42, 0, 0, 0, 1.12, 1],
        [0.56, 0, 0, 0, 0.92, 1],
        [0.75, 0, 0, 0, 0.84, 1],
        [0.91, 0, 0, 0, 1.03, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      parts: [1],
      origin: [15, 12],
      run: [
        [0],
        [0.14, 0.96],
        [0.28, -0.72],
        [0.42, 1.44],
        [0.56, -0.96],
        [0.75, -1.92],
        [0.91, 0.36],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
    {
      origin: [3, 12],
      run: [
        [0],
        [0.14, 0, 0, -2],
        [0.28, 0, 0, 2],
        [0.42, 0, 0, -3],
        [0.56, 0, 0, 3],
        [0.75, 0, 0, 6.5],
        [0.91, 0, 0, -2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.36],
    },
  ],
});
export { LineDotRightHorizontal as LineDotRightHorizontalIcon };
