"use client";
// Generated from icons/motion/circle-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleCheck as CircleCheckStatic } from "@/registry/default/components/icons/circle-check";

export const CircleCheck = /* @__PURE__ */ createAnimatedIcon(CircleCheckStatic, {
  duration: 600,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1800,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [8, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.16, 0, 0, 0, 0.15, 0.15, 0],
        [0.18, 0, 0, 0, 0.2],
        [0.3],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [2],
      origin: [10.5, 14.5],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.28, 0, 0, 0, 0.15, 0.15, 0],
        [0.3, 0, 0, 0, 0.2],
        [0.5, 0, 0, 0, 1.12],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.24],
        [0.4984, 0, 0, 0, 0.92],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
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
  tone: [0],
  add: [
    [
      "path",
      { d: "M16 9 10.5 14.5", opacity: "0" },
    ],
    [
      "path",
      { d: "M10.5 14.5 8 12", opacity: "0" },
    ],
  ],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            origin: [12, 12],
            run: [
              [0],
              [0.24],
              [0.4984, 0, 0, 0, 0.92],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
          },
          {
            parts: [1],
            origin: [2, 12],
            run: [
              [0, 9.631, 3.631, -135, 0.355, 1, 0],
              [0.1, 9.631, 3.631, -135, 0.355, 1],
              [0.16, 9.631, 3.631, -135, 0.355, 1],
              [0.3, 9.631, 3.631, -135, 0, 1],
              [1, 9.631, 3.631, -135, 0, 1, 0],
            ],
            easing: ["linear", "", "linear", "steps(1, end)"],
          },
          {
            parts: [2],
            origin: [2, 12],
            run: [
              [0, 15.131, -4.131, 135, 0.578, 1, 0],
              [0.1, 15.131, -4.131, 135, 0.578, 1],
              [0.28, 15.131, -4.131, 135, 0.578, 1],
              [0.5, 15.131, -4.131, 135, 0, 1],
              [1, 15.131, -4.131, 135, 0, 1, 0],
            ],
            easing: ["linear", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)"],
          },
        ],
        add: [
          [
            "path",
            { d: "M2 11.4h18v1.2h-18z", opacity: "0" },
          ],
          [
            "path",
            { d: "M2 11.4h18v1.2h-18z", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { CircleCheck as CircleCheckIcon };
