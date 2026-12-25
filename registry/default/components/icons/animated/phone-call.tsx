"use client";
// Generated from icons/motion/phone-call.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { PhoneCall as PhoneCallStatic } from "@/registry/default/components/icons/phone-call";

export const PhoneCall = /* @__PURE__ */ createAnimatedIcon(PhoneCallStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [10, 14],
      run: [
        [0],
        [0.07, 0, 0, -7],
        [0.17, 0, 0, 7],
        [0.27, 0, 0, -7],
        [0.37, 0, 0, 5],
        [0.48, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [13, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.14, 0, 0, 0, 0.5, 0.5, 0],
        [0.36, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [13, 11],
      run: [
        [0],
        [0.05, 0, 0, 0, 1, 1, 0],
        [0.32, 0, 0, 0, 0.88, 0.88, 0],
        [0.54, 0, 0, 0, 1.07],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { PhoneCall as PhoneCallIcon };
