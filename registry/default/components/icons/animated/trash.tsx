"use client";
// Generated from icons/motion/trash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Trash as TrashStatic } from "@/registry/default/components/icons/trash";

export const Trash = /* @__PURE__ */ createAnimatedIcon(TrashStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3, 4],
      origin: [3, 6],
      run: [
        [0],
        [0.1, 0, 0.5, 1.5],
        [0.32, 0, -0.3, -14],
        [0.42, 0, -0.3, -12.5],
        [0.56, 0, 0.7],
        [0.68, 0, -0.3, -4.5],
        [0.8, 0, 0.2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
    },
    {
      parts: [2],
      origin: [12, 22],
      run: [
        [0],
        [0.1],
        [0.316, 0, 0, 0, 0.98, 1.02],
        [0.541],
        [0.613, 0, 0, 0, 1.08, 0.93],
        [1],
      ],
      easing: ["", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.08],
        [0.3122, 0, -0.8, 0, 1, 1.12],
        [0.51],
        [0.596, 0, 1.1, 0, 1, 0.72],
        [0.7336, 0, -0.7, 0, 1, 1.06],
        [0.94],
        [1],
      ],
    },
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.14],
        [0.3722, 0, -0.8, 0, 1, 1.12],
        [0.57],
        [0.656, 0, 1.1, 0, 1, 0.72],
        [0.7936, 0, -0.7, 0, 1, 1.06],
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
            parts: [1, 2],
            origin: [3, 6],
            run: [
              [0],
              [0.1, 0, 0.5, 1.5],
              [0.32, 0, -0.3, -14],
              [0.42, 0, -0.3, -12.5],
              [0.56, 0, 0.7],
              [0.68, 0, -0.3, -4.5],
              [0.8, 0, 0.2],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", ""],
          },
          {
            parts: [0],
            origin: [12, 22],
            run: [
              [0],
              [0.1],
              [0.316, 0, 0, 0, 0.98, 1.02],
              [0.541],
              [0.613, 0, 0, 0, 1.08, 0.93],
              [1],
            ],
            easing: ["", "", "", "", 0.5],
          },
        ],
      },
    },
  },
});
export { Trash as TrashIcon };
