"use client";
// Generated from icons/motion/info.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Info as InfoStatic } from "@/registry/default/components/icons/info";

export const Info = /* @__PURE__ */ createAnimatedIcon(InfoStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 9],
      run: [
        [0],
        [0.14, 0, 0.7, 0, 1.2, 0.82],
        [0.36, 0, -2.9, 0, 0.94, 1.08],
        [0.56, 0, 1.1, 0, 1.2, 0.82],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 16],
      run: [
        [0],
        [0.14, 0, 0, 0, 1, 0.86],
        [0.3, 0, 0, 0, 1, 1.12],
        [0.5, 0, 0, 0, 1, 1.04],
        [0.62, 0, 0, 0, 1, 0.68],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  still: ["filled"],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            parts: [3],
            run: [
              [0],
              [0.14, 0, 0.7],
              [0.36, 0, -2.4],
              [0.56, 0, 1],
              [0.62, 0, 1.5],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
          },
          {
            parts: [4],
            run: [
              [0],
              [0.14, 0, 0.7],
              [0.32, 0, -0.8],
              [0.5, 0, -0.4],
              [0.56, 0, 1],
              [0.62, 0, 1.5],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
          },
          {
            parts: [2],
            run: [
              [0],
              [0.14, 0, 0.3],
              [0.36, 0, -2.1],
              [0.56, 0, 0.4],
              [0.62, 0, 0.6],
              [1],
            ],
            easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
          },
          {
            parts: [1],
            run: [
              [0],
              [1],
            ],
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
            { d: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM10 16V5.4a2 2 0 0 1 4 0V16a2 2 0 0 1-4 0z", fillRule: "evenodd", opacity: "0" },
          ],
          [
            "path",
            { d: "M10.8 4.4h2.4v1.1h-2.4z", fillRule: "evenodd", opacity: "0" },
          ],
          [
            "path",
            { d: "M10 8a2 2 0 1 0 4 0a2 2 0 1 0-4 0zM10 8a2 2 0 1 0 4 0a2 2 0 1 0-4 0z", fillRule: "evenodd", opacity: "0" },
          ],
          [
            "path",
            { d: "M10.4 9.2A2 2 0 0 0 13.6 9.2V10.8A2 2 0 0 0 10.4 10.8z", fillRule: "evenodd", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { Info as InfoIcon };
