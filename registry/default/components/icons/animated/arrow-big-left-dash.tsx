"use client";
// Generated from icons/motion/arrow-big-left-dash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowBigLeftDash as ArrowBigLeftDashStatic } from "@/registry/default/components/icons/arrow-big-left-dash";

export const ArrowBigLeftDash = /* @__PURE__ */ createAnimatedIcon(ArrowBigLeftDashStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [16, 12],
      run: [
        [0],
        [0.26, 3, 0, 0, 0.94, 1],
        [0.4, 3.4, 0, 0, 0.92, 1],
        [0.54, -2.5, 0, 0, 1.06, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.26, 2.8],
        [0.4, 3.2],
        [0.5, -1.8],
        [0.62, 1.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.36],
    },
  ],
});
export { ArrowBigLeftDash as ArrowBigLeftDashIcon };
