"use client";
// Generated from icons/motion/terminal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Terminal as TerminalStatic } from "@/registry/default/components/icons/terminal";

export const Terminal = /* @__PURE__ */ createAnimatedIcon(TerminalStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [4, 11],
      run: [
        [0],
        [0.12, 1.6],
        [0.23, -0.6, 0, -8],
        [0.35, 2],
        [0.46, -0.7, 0, -10],
        [0.58, 2.3, 0.9],
        [0.75, -1.8, 0, 3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [0],
      origin: [16, 19],
      run: [
        [0],
        [0.56],
        [0.62, 0, 0.4],
        [0.76, -2.3, 0, -6],
        [0.88, 0.3, 0, 2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.7],
    },
  ],
});
export { Terminal as TerminalIcon };
