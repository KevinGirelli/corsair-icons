"use client";
// Generated from icons/motion/phone-incoming.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PhoneIncoming as PhoneIncomingStatic } from "@/registry/default/components/icons/phone-incoming";

export const PhoneIncoming = /* @__PURE__ */ createAnimatedIcon(PhoneIncomingStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.2, 2.2, -2.2],
        [0.34, -1.4, 1.4],
        [0.5, 0.5, -0.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [4, 20],
      run: [
        [0],
        [0.31],
        [0.42, -1, 1, -5],
        [0.6, 0.3, -0.3, 2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { PhoneIncoming as PhoneIncomingIcon };
