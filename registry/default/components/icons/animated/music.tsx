"use client";
// Generated from icons/motion/music.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Music as MusicStatic } from "@/registry/default/components/icons/music";

export const Music = /* @__PURE__ */ createAnimatedIcon(MusicStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [15, 11],
      run: [
        [0],
        [0.16, 0, 0, 6],
        [0.32],
        [0.48, 0, 0, -6],
        [0.64],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [15, 11],
      run: [
        [0],
        [0.16, 0, -1.7, 6],
        [0.32],
        [0.48, 0, 0, -6],
        [0.64],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [15, 11],
      run: [
        [0],
        [0.16, 0, 0, 6],
        [0.32],
        [0.48, 0, -1.7, -6],
        [0.64],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Music as MusicIcon };
