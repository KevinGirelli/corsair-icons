"use client";
// Generated from icons/motion/x-line-top.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { XLineTop as XLineTopStatic } from "@/registry/default/components/icons/x-line-top";

export const XLineTop = /* @__PURE__ */ createAnimatedIcon(XLineTopStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [1, 2],
      origin: [12, 14],
      run: [
        [0],
        [0.24, 0, 1.5],
        [0.42, 0, -1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 4],
      run: [
        [0],
        [0.32],
        [0.46, 0, -1.3, 0, 0.88, 1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { XLineTop as XLineTopIcon };
