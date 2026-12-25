"use client";
// Generated from icons/motion/disc.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Disc as DiscStatic } from "@/registry/default/components/icons/disc";

export const Disc = /* @__PURE__ */ createAnimatedIcon(DiscStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [12, 12],
      run: [
        [0],
        [0.18, 0, 0, 0, 0.91],
        [0.4, 0, 0, 0, 1.03],
        [0.6, 0, 0, 0, 0.99],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: [12, 12],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.08, 0, 0, -40, 1, 1, 0],
        [0.2, 0, 0, -15],
        [0.62, 0, 0, 100],
        [0.82, 0, 0, 120, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M6.2 10.2a6 6 0 0 1 4-4", opacity: "0" },
    ],
    [
      "path",
      { d: "M17.8 13.8a6 6 0 0 1-4 4", opacity: "0" },
    ],
  ],
});
export { Disc as DiscIcon };
