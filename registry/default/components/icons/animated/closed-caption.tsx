"use client";
// Generated from icons/motion/closed-caption.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClosedCaption as ClosedCaptionStatic } from "@/registry/default/components/icons/closed-caption";

export const ClosedCaption = /* @__PURE__ */ createAnimatedIcon(ClosedCaptionStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.12, 0, 0, 0, 0.5, 0.5, 0],
        [0.28, 0, 0.8, 0, 1.06],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.44, 0, 0, 0, 0.5, 0.5, 0],
        [0.6, 0, 0.8, 0, 1.06],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16],
        [0.28, 0, 1.1],
        [0.42],
        [0.48],
        [0.6, 0, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { ClosedCaption as ClosedCaptionIcon };
