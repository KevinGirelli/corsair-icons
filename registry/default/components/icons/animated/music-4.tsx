"use client";
// Generated from icons/motion/music-4.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Music4 as Music4Static } from "@/registry/default/components/icons/music-4";

export const Music4 = /* @__PURE__ */ createAnimatedIcon(Music4Static, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.08, 0, -1.6],
        [0.18, 0, 0.3],
        [0.34],
        [0.42, 0, -1.2],
        [0.52, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [3],
      run: [
        [0],
        [0.16],
        [0.26, 0, -1.6],
        [0.36, 0, 0.3],
        [0.5],
        [0.6, 0, -1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.08, 0, -1.2],
        [0.18, 0, 0.8],
        [0.27, 0, -1.2],
        [0.37, 0, 0.8],
        [0.46, 0, -0.9],
        [0.6, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
  ],
});
export { Music4 as Music4Icon };
