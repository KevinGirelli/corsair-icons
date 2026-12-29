"use client";
// Generated from icons/motion/hand-helping.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { HandHelping as HandHelpingStatic } from "@/registry/default/components/icons/hand-helping";

export const HandHelping = /* @__PURE__ */ createAnimatedIcon(HandHelpingStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [5, 16],
      run: [
        [0],
        [0.14, -1.2, 0.4, 7],
        [0.32, 1.4, -0.6, -9],
        [0.5, 1.4, 1, 8],
        [0.68, 1.2, -0.4, -7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { HandHelping as HandHelpingIcon };
