"use client";
// Generated from icons/motion/metronome.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Metronome as MetronomeStatic } from "@/registry/default/components/icons/metronome";

export const Metronome = /* @__PURE__ */ createAnimatedIcon(MetronomeStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [1, 3],
      origin: [12, 17],
      run: [
        [0],
        [0.18, 0, 0, 12],
        [0.4, 0, 0, -4.5],
        [0.62, 0, 0, 11],
        [0.8, 0, 0, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.12],
        [0.22, 0, 1.2],
        [0.34],
        [0.44, 0, -0.9],
        [0.56],
        [0.66, 0, 1.1],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Metronome as MetronomeIcon };
