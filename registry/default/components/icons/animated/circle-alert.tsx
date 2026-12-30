"use client";
// Generated from icons/motion/circle-alert.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleAlert as CircleAlertStatic } from "@/registry/default/components/icons/circle-alert";

export const CircleAlert = /* @__PURE__ */ createAnimatedIcon(CircleAlertStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 14],
      run: [
        [0],
        [0.12, 0, 0, -20],
        [0.28, 0, 0, 18],
        [0.44, 0, 0, -13],
        [0.6, 0, 0, 9],
        [0.78, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 16],
      run: [
        [0],
        [0.18, 1.4],
        [0.34, -1.3],
        [0.5, 0.9],
        [0.66, -0.6],
        [0.84, 0.25],
        [1],
      ],
    },
  ],
  still: ["filled"],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            origin: [12, 12],
            run: [
              [0],
              [0.12, 0, 0, -20],
              [0.28, 0, 0, 18],
              [0.44, 0, 0, -13],
              [0.6, 0, 0, 9],
              [0.78, 0, 0, -4],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
          },
        ],
      },
    },
  },
});
export { CircleAlert as CircleAlertIcon };
