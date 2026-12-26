"use client";
// Generated from icons/motion/hdmi-port.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HdmiPort as HdmiPortStatic } from "@/registry/default/components/icons/hdmi-port";

export const HdmiPort = /* @__PURE__ */ createAnimatedIcon(HdmiPortStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.09, 0, 0, 0, 0.97, 1.15],
        [0.2, 0, 0, 0, 1, 0.84],
        [0.31, 0, 0, 0, 0.97, 1.15],
        [0.42, 0, 0, 0, 1, 0.84],
        [0.56, 0, 0, 0, 1, 0.88],
        [0.7, 0, 0, 0, 0.96, 1.15],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 0.8, 1],
        [0.2, 0, 0, 0, 1.15, 1],
        [0.31, 0, 0, 0, 0.8, 1],
        [0.42, 0, 0, 0, 1.15, 1],
        [0.56, 0, 0, 0, 0.8, 1],
        [0.7, 0, 0, 0, 1.15, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { HdmiPort as HdmiPortIcon };
