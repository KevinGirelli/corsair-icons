"use client";
// Generated from icons/motion/activity.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Activity as ActivityStatic } from "@/registry/default/components/icons/activity";

export const Activity = /* @__PURE__ */ createAnimatedIcon(ActivityStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [2, 12],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.12, 0, 0, 0, 0.15, 0.15, 0],
        [0.14, 0, 0, 0, 0.2],
        [0.34],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [9.24, 2.18],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.33, 0, 0, 0, 0.15, 0.15, 0],
        [0.35, 0, 0, 0, 0.2],
        [0.48],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [14.76, 21.82],
      run: [
        [0],
        [0.08, 0, 0, 0, 1, 1, 0],
        [0.47, 0, 0, 0, 0.15, 0.15, 0],
        [0.49, 0, 0, 0, 0.2],
        [0.68, 0, 0, 0, 1.06],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  still: ["sharp"],
  add: [
    [
      "path",
      { d: "M2 12h2.49a2 2 0 0 0 1.92-1.46l2.35-8.36a.25.25 0 0 1 .48 0", opacity: "0" },
    ],
    [
      "path",
      { d: "M9.24 2.18l5.52 19.64", opacity: "0" },
    ],
    [
      "path",
      { d: "M14.76 21.82a.25.25 0 0 0 .48 0l2.35-8.36A2 2 0 0 1 19.52 12H22", opacity: "0" },
    ],
  ],
  ...{
    styles: {
      sharp: {
        tracks: [
          {
            parts: [1],
            origin: [2, 12],
            run: [
              [0],
              [0.08, 0, 0, 0, 1, 1, 0],
              [0.12, 0, 0, 0, 0.15, 0.15, 0],
              [0.14, 0, 0, 0, 0.2],
              [0.34],
              [1],
            ],
            easing: ["linear", "steps(1, end)", "linear", "linear", ""],
          },
          {
            parts: [2],
            origin: [8.6, 2.749],
            run: [
              [0],
              [0.08, 0, 0, 0, 1, 1, 0],
              [0.33, 0, 0, 0, 0.15, 0.15, 0],
              [0.35, 0, 0, 0, 0.2],
              [0.48],
              [1],
            ],
            easing: ["linear", "steps(1, end)", "linear", "linear", ""],
          },
          {
            parts: [3],
            origin: [14.6, 21.251],
            run: [
              [0],
              [0.08, 0, 0, 0, 1, 1, 0],
              [0.47, 0, 0, 0, 0.15, 0.15, 0],
              [0.49, 0, 0, 0, 0.2],
              [0.68, 0, 0, 0, 1.06],
              [1],
            ],
            easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
          },
          {
            parts: [0],
            run: [
              [0, 0, 0, 0, 1, 1, 0],
              [1, 0, 0, 0, 1, 1, 0],
            ],
          },
        ],
        add: [
          [
            "path",
            { d: "M2 12L6 12L8.6 2.749", strokeMiterlimit: "2", opacity: "0" },
          ],
          [
            "path",
            { d: "M8.6 2.749L9 1.326L14.6 21.251", strokeMiterlimit: "2", opacity: "0" },
          ],
          [
            "path",
            { d: "M14.6 21.251L15 22.674L18 12L22 12", strokeMiterlimit: "2", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { Activity as ActivityIcon };
