"use client";
// Generated from icons/motion/shield-check.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ShieldCheck as ShieldCheckStatic } from "@/registry/default/components/icons/shield-check";

export const ShieldCheck = /* @__PURE__ */ createAnimatedIcon(ShieldCheckStatic, {
  duration: 700,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2100,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 22],
      run: [
        [0],
        [0.22, 0, -1.2, 0, 0.97, 1.03],
        [0.42, 0, 0.8, 0, 1.04, 0.93],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [2],
      origin: [9, 12],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.18, 0, 0, 0, 0.15, 0.15, 0],
        [0.2, 0, 0, 0, 0.2],
        [0.3],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "linear", ""],
    },
    {
      parts: [3],
      origin: [11, 14],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.28, 0, 0, 0, 0.15, 0.15, 0],
        [0.3, 0, 0, 0, 0.2],
        [0.42, 0, 0, 0, 1.1],
        [1],
      ],
      easing: ["linear", "steps(1, end)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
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
      { d: "m9 12 2 2", opacity: "0" },
    ],
    [
      "path",
      { d: "m11 14 4-4", opacity: "0" },
    ],
  ],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            origin: [12, 22],
            run: [
              [0],
              [0.22, 0, -1.2, 0, 0.97, 1.03],
              [0.42, 0, 0.8, 0, 1.04, 0.93],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
          },
          {
            parts: [1],
            origin: [2, 12],
            run: [
              [0, 10.131, 3.131, -135, 0.317, 1, 0],
              [0.1, 10.131, 3.131, -135, 0.317, 1],
              [0.18, 10.131, 3.131, -135, 0.317, 1],
              [0.3, 10.131, 3.131, -135, 0, 1],
              [1, 10.131, 3.131, -135, 0, 1, 0],
            ],
            easing: ["linear", "", "linear", "steps(1, end)"],
          },
          {
            parts: [2],
            origin: [2, 12],
            run: [
              [0, 14.131, -3.131, 135, 0.466, 1, 0],
              [0.1, 14.131, -3.131, 135, 0.466, 1],
              [0.28, 14.131, -3.131, 135, 0.466, 1],
              [0.42, 14.131, -3.131, 135, 0, 1],
              [1, 14.131, -3.131, 135, 0, 1, 0],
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
export { ShieldCheck as ShieldCheckIcon };
