"use client";
// Generated from icons/motion/phone-outgoing.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PhoneOutgoing as PhoneOutgoingStatic } from "@/registry/default/components/icons/phone-outgoing";

export const PhoneOutgoing = /* @__PURE__ */ createAnimatedIcon(PhoneOutgoingStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [16, 8],
      run: [
        [0],
        [0.16, -1.4, 1.4],
        [0.34, 1.9, -1.9, 0, 1, 1, 0],
        [0.4, -2, 2, 0, 0.4, 0.4, 0],
        [0.62, 0.8, -0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.16, 0.4, -0.4],
        [0.3, -1, 1],
        [0.46, 0.2, -0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { PhoneOutgoing as PhoneOutgoingIcon };
