"use client";
// Generated from icons/motion/mail.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Mail as MailStatic } from "@/registry/default/components/icons/mail";

export const Mail = /* @__PURE__ */ createAnimatedIcon(MailStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [2, 7],
      run: [
        [0],
        [0.34, 0, 0, -66],
        [0.52, 0, 0, -62],
        [0.7, 0, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [3],
      origin: [22, 7],
      run: [
        [0],
        [0.34, 0, 0, 66],
        [0.52, 0, 0, 62],
        [0.7, 0, 0, -5],
        [1],
      ],
      easing: ["cubic-bezier(0.3, 0, 0.2, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.7],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.3, 0, 0, 0, 0.97, 1.04],
        [0.56],
        [0.74, 0, 0, 0, 1.04, 0.91],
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
  still: ["filled"],
  tone: [1],
  add: [
    [
      "path",
      { d: "M2 7l9 5.727a2 2 0 0 0 1.0045 .2705", opacity: "0" },
    ],
    [
      "path",
      { d: "M22 7l-8.991 5.727a2 2 0 0 1-1.0045 .2705", opacity: "0" },
    ],
  ],
  ...{
    styles: {
      filled: {
        tracks: [
          {
            parts: [2],
            origin: [12, 4],
            run: [
              [0],
              [0.17, 0, -0.55, 0, 1, 0],
              [0.61, 0, 0.8, 0, 1, 0],
              [0.74, 0, 1.44, 0, 1.04, 0.95],
              [1],
            ],
            easing: ["cubic-bezier(0.55, 0, 0.9, 0.5)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
          },
          {
            parts: [3],
            origin: [12, 4],
            run: [
              [0, 0, -0.55, 0, 1, 0, 0],
              [0.17, 0, -0.55, 0, 1, 0],
              [0.34, 0, -0.6],
              [0.52, 0, -0.1, 0, 1, 0.94],
              [0.61, 0, 0.8, 0, 1, 0],
              [1, 0, 0.8, 0, 1, 0, 0],
            ],
            easing: ["steps(1, end)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", "steps(1, end)"],
          },
          {
            parts: [1],
            origin: [12, 20],
            run: [
              [0],
              [0.3, 0, 0, 0, 0.97, 1.04],
              [0.56],
              [0.74, 0, 0, 0, 1.04, 0.91],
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
            { d: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM4.075 4H19.925V5.95L22.075 9.324L13.075 15.057A2 2 0 0 1 10.925 15.057L1.925 9.324L4.075 5.95z", fillRule: "evenodd", opacity: "0" },
          ],
          [
            "path",
            { d: "M4.075 4H19.925V5.95L12 10.999L4.075 5.95z", fillRule: "evenodd", opacity: "0" },
          ],
          [
            "path",
            { d: "M4.5 4L11 .1a1.9 1.9 0 0 1 2 0L19.5 4z", opacity: "0" },
          ],
        ],
      },
    },
  },
});
export { Mail as MailIcon };
