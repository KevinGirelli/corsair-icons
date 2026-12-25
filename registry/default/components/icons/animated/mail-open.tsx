"use client";
// Generated from icons/motion/mail-open.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MailOpen as MailOpenStatic } from "@/registry/default/components/icons/mail-open";

export const MailOpen = /* @__PURE__ */ createAnimatedIcon(MailOpenStatic, {
  duration: 950,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2850,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 10],
      run: [
        [0],
        [0.2, 0, 0, 0, 1, 1.24],
        [0.74, 0, 0, 0, 1, 1.24],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 7.5],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.1, 0, 1.8, 0, 1, 1, 0],
        [0.32],
        [0.58],
        [0.72, 0, 1.8, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      parts: [3],
      origin: [12, 10.5],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.18, 0, 1.8, 0, 1, 1, 0],
        [0.4],
        [0.58],
        [0.72, 0, 1.8, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
  add: [
    [
      "path",
      { d: "M9.5 7.5h5", opacity: "0" },
    ],
    [
      "path",
      { d: "M9.5 10.5h5", opacity: "0" },
    ],
  ],
});
export { MailOpen as MailOpenIcon };
