"use client";
// Generated from icons/motion/microwave.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Microwave as MicrowaveStatic } from "@/registry/default/components/icons/microwave";

export const Microwave = /* @__PURE__ */ createAnimatedIcon(MicrowaveStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [10, 14],
      run: [
        [0],
        [0.09, 0, 0, 0, 1.03, 1.04],
        [0.18, 0, 0, 0, 1, 0.99],
        [0.3, 0, 0, 0, 1.04, 1.05],
        [0.39, 0, 0, 0, 1, 0.98],
        [0.51, 0, 0, 0, 0.93, 0.9],
        [0.65, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [18, 11.5],
      run: [
        [0],
        [0.09, 0, 0, 0, 1, 0.9],
        [0.18],
        [0.3, 0, 0, 0, 1, 0.86],
        [0.39],
        [0.51, 0, 0, 0, 1, 0.82],
        [0.66, 0, 0, 0, 1, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.09, 0, 0, -1],
        [0.18],
        [0.3, 0, 0, 1.4],
        [0.39],
        [0.51, 0, 0, 0, 1.02, 0.96],
        [0.65, 0, -1.1, -2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Microwave as MicrowaveIcon };
