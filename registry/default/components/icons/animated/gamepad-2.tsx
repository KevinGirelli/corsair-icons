"use client";
// Generated from icons/motion/gamepad-2.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gamepad2 as Gamepad2Static } from "@/registry/default/components/icons/gamepad-2";

export const Gamepad2 = /* @__PURE__ */ createAnimatedIcon(Gamepad2Static, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      origin: [12, 12],
      run: [
        [0],
        [0.22, -1.6, 0, -8],
        [0.48, 1.6, 0, 8],
        [0.64, 0, 0.6],
        [0.76, 0, -1.6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "", 0.5],
    },
    {
      parts: [0, 1],
      origin: [8, 11],
      run: [
        [0],
        [0.16, 0, 0, -12],
        [0.42, 0, 0, 12],
        [0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
    {
      parts: [2, 3],
      origin: "center",
      run: [
        [0],
        [0.5],
        [0.62, 0, 0.8, 0, 0.8],
        [0.74, 0, 0.8, 0, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { Gamepad2 as Gamepad2Icon };
