"use client";
// Generated from icons/motion/circle.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Circle as CircleStatic } from "@/registry/default/components/icons/circle";

export const Circle = /* @__PURE__ */ createAnimatedIcon(CircleStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0, 0, -6, 0, 1, 1, 0],
        [0.08, 0, -5.6],
        [0.26],
        [0.34, 0, 0, 0, 1.35, 0.85, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [2],
      origin: [12, 12],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.26, 0, 0, 0, 0.2, 0.2, 0],
        [0.3, 0, 0, 0, 0.3],
        [0.46, 0, 0, 0, 0.85],
        [0.6, 0, 0, 0, 1.12, 1.12, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.24, 0, 0, 0, 0.97],
        [0.46, 0, 0, 0, 0.98],
        [0.64, 0, 0, 0, 1.09],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  still: ["filled"],
  tone: [0],
  add: [
    [
      "path",
      { d: "M12 12h.01", opacity: "0" },
    ],
    [
      "circle",
      { cx: "12", cy: "12", r: "7", opacity: "0" },
    ],
  ],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            parts: [2],
            origin: [12, 12],
            run: [
              [0],
              [0.22, 0, -5, 0, 0.16],
              [0.38, 0, 0, 0, 0.16],
              [0.64, 0, 0, 0, 1.09],
              [1],
            ],
            easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
          },
          {
            parts: [1],
            origin: [12, 12],
            run: [
              [0],
              [0.24, 0, 0, 0, 0.96],
              [0.46, 0, 0, 0, 0.98],
              [0.64, 0, 0, 0, 1.09],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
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
            { d: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0zM2 12a10 10 0 1 1 20 0a10 10 0 1 1-20 0z", opacity: "0" },
          ],
          [
            "path",
            { d: "M3.3000000000000007 12a8.7 8.7 0 1 0 17.4 0a8.7 8.7 0 1 0-17.4 0z", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { Circle as CircleIcon };
