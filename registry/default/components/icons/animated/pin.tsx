"use client";
// Generated from icons/motion/pin.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pin as PinStatic } from "@/registry/default/components/icons/pin";

export const Pin = /* @__PURE__ */ createAnimatedIcon(PinStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 22],
      run: [
        [0],
        [0.24, 0, -2.2, 8],
        [0.32, 0, -2.2, 7],
        [0.46],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
    {
      parts: [1],
      origin: [12, 17],
      run: [
        [0],
        [0.45],
        [0.56, 0, 2, 0, 1.06, 0.93],
        [0.626, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.45],
        [0.56, 0, 0, 0, 1, 0.6],
        [0.626, 0, 0, 0, 1, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Pin as PinIcon };
