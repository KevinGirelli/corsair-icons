"use client";
// Generated from icons/motion/arrow-big-up-dash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowBigUpDash as ArrowBigUpDashStatic } from "@/registry/default/components/icons/arrow-big-up-dash";

export const ArrowBigUpDash = /* @__PURE__ */ createAnimatedIcon(ArrowBigUpDashStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 16],
      run: [
        [0],
        [0.26, 0, 3, 0, 1, 0.94],
        [0.4, 0, 3.4, 0, 1, 0.92],
        [0.54, 0, -2.5, 0, 1, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.26, 0, 2.8],
        [0.4, 0, 3.2],
        [0.5, 0, -1.8],
        [0.62, 0, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
  ],
});
export { ArrowBigUpDash as ArrowBigUpDashIcon };
