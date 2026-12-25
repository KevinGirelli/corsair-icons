"use client";
// Generated from icons/motion/radio-receiver.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { RadioReceiver as RadioReceiverStatic } from "@/registry/default/components/icons/radio-receiver";

export const RadioReceiver = /* @__PURE__ */ createAnimatedIcon(RadioReceiverStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2],
      origin: [12, 18],
      run: [
        [0],
        [0.14, 0, -0.6, -6],
        [0.28],
        [0.42, 0, -0.6, 6],
        [0.56],
        [0.68, 0, -0.4, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [18, 12],
      run: [
        [0],
        [0.14, 0, -1.1, 0, 1.5],
        [0.28, 0, 0, 0, 0.85],
        [0.42, 0, 0.2, 0, 1.5],
        [0.56, 0, 0, 0, 0.85],
        [0.68, 0, -0.6, 0, 1.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { RadioReceiver as RadioReceiverIcon };
