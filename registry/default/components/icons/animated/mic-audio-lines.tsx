"use client";
// Generated from icons/motion/mic-audio-lines.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MicAudioLines as MicAudioLinesStatic } from "@/registry/default/components/icons/mic-audio-lines";

export const MicAudioLines = /* @__PURE__ */ createAnimatedIcon(MicAudioLinesStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [8],
      origin: [12, 17],
      run: [
        [0],
        [0.1, 0, 0, 0, 1.1, 0.9],
        [0.24, 0, 0, 0, 0.94, 1.08],
        [0.4, 0, 0, 0, 1.06, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0, 2],
      run: [
        [0],
        [0.06],
        [0.2, 0, -1.6],
        [0.36, 0, 0.4],
        [0.5, 0, -0.9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [6, 3],
      origin: "center",
      run: [
        [0],
        [0.1],
        [0.26, 0, 0, 0, 1, 1.2],
        [0.44, 0, 0, 0, 1, 0.62],
        [0.62, 0, 0, 0, 1, 1.12],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [4, 5],
      origin: "center",
      run: [
        [0],
        [0.2],
        [0.38, 0, 0, 0, 1, 1.5],
        [0.56, 0, 0, 0, 1, 0.7],
        [0.72, 0, 0, 0, 1, 1.25],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
  ],
});
export { MicAudioLines as MicAudioLinesIcon };
