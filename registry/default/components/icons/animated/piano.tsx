"use client";
// Generated from icons/motion/piano.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Piano as PianoStatic } from "@/registry/default/components/icons/piano";

export const Piano = /* @__PURE__ */ createAnimatedIcon(PianoStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [5, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 1.2],
        [0.28, 0, 0, 0, 1, 1.2],
        [0.44],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0, 2],
      origin: [12, 12],
      run: [
        [0],
        [0.32],
        [0.46, 0, 0, 0, 1, 1.2],
        [0.58, 0, 0, 0, 1, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [3, 4],
      origin: [12, 13],
      run: [
        [0],
        [0.16, 0, 0, 0, 1.02, 1.08],
        [0.32],
        [0.48, 0, 0, 0, 1.03, 1.09],
        [0.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Piano as PianoIcon };
