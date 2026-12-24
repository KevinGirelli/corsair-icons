"use client";
// Generated from icons/motion/x.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { X as XStatic } from "@/registry/default/components/icons/x";

export const X = /* @__PURE__ */ createAnimatedIcon(XStatic, {
  duration: 450,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1350,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, 7],
        [0.4, 0, 0, -31],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.16, 0, 0, -7],
        [0.4, 0, 0, 31],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
  ],
});
export { X as XIcon };
