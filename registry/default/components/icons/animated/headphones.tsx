"use client";
// Generated from icons/motion/headphones.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Headphones as HeadphonesStatic } from "@/registry/default/components/icons/headphones";

export const Headphones = /* @__PURE__ */ createAnimatedIcon(HeadphonesStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 11],
      run: [
        [0],
        [0.14, 0, 0, 6.5],
        [0.32, 0, 0, 5],
        [0.5, 0, 0, -6.5],
        [0.68, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.06, -0.6, 0, 0, 0.6, 0.6, 0],
        [0.16],
        [0.28, 0.5],
        [0.38, 1, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: "center",
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.4, 0.6, 0, 0, 0.6, 0.6, 0],
        [0.52],
        [0.62, -0.5],
        [0.74, -1, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M11 15.3q1.3 2.2 0 4.4", opacity: "0" },
    ],
    [
      "path",
      { d: "M13 15.3q-1.3 2.2 0 4.4", opacity: "0" },
    ],
  ],
});
export { Headphones as HeadphonesIcon };
