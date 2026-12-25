"use client";
// Generated from icons/motion/book-audio.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { BookAudio as BookAudioStatic } from "@/registry/default/components/icons/book-audio";

export const BookAudio = /* @__PURE__ */ createAnimatedIcon(BookAudioStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: "center",
      run: [
        [0],
        [0.176, 0, 0, 0, 1, 0.35],
        [0.368, 0, 0, 0, 1, 1.15],
        [0.544, 0, 0, 0, 1, 0.75],
        [0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.1],
        [0.276, 0, 0, 0, 1, 0.35],
        [0.468, 0, 0, 0, 1, 1.15],
        [0.644, 0, 0, 0, 1, 0.75],
        [0.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.2],
        [0.376, 0, 0, 0, 1, 0.35],
        [0.568, 0, 0, 0, 1, 1.15],
        [0.744, 0, 0, 0, 1, 0.75],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.2],
        [0.32, 1],
        [0.44, -0.8],
        [0.56, 0.5],
        [0.68, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { BookAudio as BookAudioIcon };
