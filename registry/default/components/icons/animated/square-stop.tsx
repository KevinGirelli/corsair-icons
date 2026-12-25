"use client";
// Generated from icons/motion/square-stop.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { SquareStop as SquareStopStatic } from "@/registry/default/components/icons/square-stop";

export const SquareStop = /* @__PURE__ */ createAnimatedIcon(SquareStopStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0, 0, 0, -90],
        [0.14, 0, 0, -102],
        [0.46, 0, 0, 10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0],
        [0.32],
        [0.5, 0, 0, 7],
        [0.7, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { SquareStop as SquareStopIcon };
