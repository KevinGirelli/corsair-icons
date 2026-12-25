"use client";
// Generated from icons/motion/clef-bass.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ClefBass as ClefBassStatic } from "@/registry/default/components/icons/clef-bass";

export const ClefBass = /* @__PURE__ */ createAnimatedIcon(ClefBassStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [7, 8],
      run: [
        [0],
        [0.14, 0, 0, -8],
        [0.32, 0, 0, 5],
        [0.48, 0, 0, -7],
        [0.66, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [19, 6],
      run: [
        [0],
        [0.12],
        [0.26, 1.9, 0, 0, 1.4],
        [0.44, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [0],
      origin: [19, 11],
      run: [
        [0],
        [0.34],
        [0.5, 1.9, 0, 0, 1.4],
        [0.66, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { ClefBass as ClefBassIcon };
