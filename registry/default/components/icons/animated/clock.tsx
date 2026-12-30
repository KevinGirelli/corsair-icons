"use client";
// Generated from icons/motion/clock.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Clock as ClockStatic } from "@/registry/default/components/icons/clock";

export const Clock = /* @__PURE__ */ createAnimatedIcon(ClockStatic, {
  duration: 1000,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3000,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0, 0, 0, -360],
        [0.18, 0, 0, -390],
        [0.72, 0, 0, 16],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.5, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [3],
      origin: [12, 12],
      run: [
        [0],
        [0.2, 0, 0, -30],
        [0.76, 0, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.5, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [1],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  still: ["filled"],
  add: [
    [
      "path",
      { d: "M12 6v6", opacity: "0" },
    ],
    [
      "path",
      { d: "m12 12 4 2", opacity: "0" },
    ],
  ],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            origin: [12, 12],
            run: [
              [0, 0, 0, -360],
              [0.18, 0, 0, -390],
              [0.72, 0, 0, 16],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.5, 0, 0.2, 1)", 0.5],
          },
        ],
      },
    },
  },
});
export { Clock as ClockIcon };
