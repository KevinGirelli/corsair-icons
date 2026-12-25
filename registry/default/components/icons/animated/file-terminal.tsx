"use client";
// Generated from icons/motion/file-terminal.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FileTerminal as FileTerminalStatic } from "@/registry/default/components/icons/file-terminal";

export const FileTerminal = /* @__PURE__ */ createAnimatedIcon(FileTerminalStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.1, 0, 0, 0, 1, 1, 0],
        [0.22],
        [0.32, 0, 0, 0, 1, 1, 0],
        [0.44],
        [1],
      ],
      easing: ["steps(1, end)"],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.42],
        [0.54, 0, 1.2, 0, 1.02, 0.96],
        [0.72, 0, -0.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.5],
        [0.64, 1.4, -0.4],
        [0.8, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.3, 0, 0.2, 1)", "", 0.5],
    },
  ],
});
export { FileTerminal as FileTerminalIcon };
