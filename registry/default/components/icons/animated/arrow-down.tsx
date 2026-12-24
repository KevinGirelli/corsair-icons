"use client";
// Generated from icons/motion/arrow-down.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ArrowDown as ArrowDownStatic } from "@/registry/default/components/icons/arrow-down";

export const ArrowDown = /* @__PURE__ */ createAnimatedIcon(ArrowDownStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 5],
      run: [
        [0],
        [0.22, 0, -1.4, 0, 1, 0.843],
        [0.4, 0, 1.6, 0, 1, 1.114],
        [0.5, 0, 5.2, 0, 1, 0.829],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [12, 19],
      run: [
        [0],
        [0.22, 0, -3.6, 0, 1.08, 1],
        [0.4, 0, 3.2, 0, 0.84, 1],
        [0.5, 0, 2.8, 0, 1.14, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { ArrowDown as ArrowDownIcon };
