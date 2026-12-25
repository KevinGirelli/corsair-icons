"use client";
// Generated from icons/motion/asterisk.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Asterisk as AsteriskStatic } from "@/registry/default/components/icons/asterisk";

export const Asterisk = /* @__PURE__ */ createAnimatedIcon(AsteriskStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.26],
        [0.38, 0, -1.6],
        [0.48, 0, 1.8],
        [0.56, 0, 1.2],
        [1],
      ],
      easing: ["linear", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, -58],
        [0.38, 0, -1.6, -58],
        [0.48, 0, 1.8, -58],
        [0.56, 0, 1.2, -58],
        [0.74, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0],
        [0.26, 0, 0, 58],
        [0.38, 0, -1.6, 58],
        [0.48, 0, 1.8, 58],
        [0.56, 0, 1.2, 58],
        [0.74, 0, 0, -8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { Asterisk as AsteriskIcon };
