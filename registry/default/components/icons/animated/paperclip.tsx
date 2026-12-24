"use client";
// Generated from icons/motion/paperclip.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Paperclip as PaperclipStatic } from "@/registry/default/components/icons/paperclip";

export const Paperclip = /* @__PURE__ */ createAnimatedIcon(PaperclipStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.24, 1.5, -1.5],
        [0.54, -1.6, 1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [17.988, 9.688],
      run: [
        [0],
        [0.24, 0, 0, 7],
        [0.46, 0, 0, 6],
        [0.6, 0, 0, -4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.55, 0, 0.9, 0.5)", 0.5],
    },
    {
      parts: [2],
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
      { d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l7.573-7.727", opacity: "0" },
    ],
    [
      "path",
      { d: "m17.988 9.688.841-.859a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551", opacity: "0" },
    ],
  ],
});
export { Paperclip as PaperclipIcon };
