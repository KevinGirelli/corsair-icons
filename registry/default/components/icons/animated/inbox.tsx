"use client";
// Generated from icons/motion/inbox.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Inbox as InboxStatic } from "@/registry/default/components/icons/inbox";

export const Inbox = /* @__PURE__ */ createAnimatedIcon(InboxStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2],
      origin: [12, 8],
      run: [
        [0, 0, -8, 0, 1, 1, 0],
        [0.1, 0, -7],
        [0.36, 0, 4.2],
        [0.48, 0, 5],
        [0.64, 0, 4],
        [0.8, 0, 4, 0, 0.3, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
      easing: ["linear", "cubic-bezier(0.55, 0, 0.9, 0.5)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "linear", ""],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.34],
        [0.48, 0, 1.5],
        [0.64, 0, -0.5],
        [1],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [1],
      origin: [12, 20],
      run: [
        [0],
        [0.36],
        [0.52, 0, 0, 0, 1.03, 0.92],
        [1],
      ],
      easing: ["", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
  tone: [1],
  add: [
    [
      "path",
      { d: "M10 8h4", opacity: "0" },
    ],
  ],
});
export { Inbox as InboxIcon };
