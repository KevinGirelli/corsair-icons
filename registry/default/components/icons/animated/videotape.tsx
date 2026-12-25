"use client";
// Generated from icons/motion/videotape.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Videotape as VideotapeStatic } from "@/registry/default/components/icons/videotape";

export const Videotape = /* @__PURE__ */ createAnimatedIcon(VideotapeStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      run: [
        [0],
        [0.2, 0, 1.4],
        [0.4, 0, -1.2],
        [0.52, 0, -0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.2, 0, 1.4],
        [0.4, 0, -1.2],
        [0.56, 0, -1.6],
        [0.68, 0, -1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3, 4],
      run: [
        [0],
        [0.2, 0, 1.4],
        [0.4, 0, -1.2],
        [0.54, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
  ],
});
export { Videotape as VideotapeIcon };
