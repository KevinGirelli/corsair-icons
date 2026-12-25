"use client";
// Generated from icons/motion/speaker.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Speaker as SpeakerStatic } from "@/registry/default/components/icons/speaker";

export const Speaker = /* @__PURE__ */ createAnimatedIcon(SpeakerStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 14],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.17],
        [0.24, 0, 0, 0, 0.92],
        [0.46, 0, 0, 0, 1.14],
        [0.6, 0, 0, 0, 0.95],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 14],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.24],
        [0.24, 0, 0, 0, 0.85],
        [0.46, 0, 0, 0, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.22],
        [0.32, 0, -1.2],
        [0.42, 0, 0.3],
        [0.52, 0, -0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { Speaker as SpeakerIcon };
