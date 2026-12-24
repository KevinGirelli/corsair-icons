"use client";
// Generated from icons/motion/play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Play as PlayStatic } from "@/registry/default/components/icons/play";

export const Play = /* @__PURE__ */ createAnimatedIcon(PlayStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [8, 12],
      run: [
        [0],
        [0.22, -1.4, 0, 0, 0.9, 1.05],
        [0.46, 2.8, 0, 0, 1.06, 0.94],
        [0.6, 2.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [1, 2],
      origin: [4.6, 12],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.3, 2.4, 0, 0, 0.3, 1, 0],
        [0.46, 0.6],
        [0.7, -1.6, 0, 0, 0.4, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", ""],
    },
  ],
  tone: [0],
  add: [
    [
      "path",
      { d: "M2 8.5h2.6", opacity: "0" },
    ],
    [
      "path",
      { d: "M2 15.5h2.6", opacity: "0" },
    ],
  ],
});
export { Play as PlayIcon };
