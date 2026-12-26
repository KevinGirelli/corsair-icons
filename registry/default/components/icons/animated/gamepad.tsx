"use client";
// Generated from icons/motion/gamepad.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Gamepad as GamepadStatic } from "@/registry/default/components/icons/gamepad";

export const Gamepad = /* @__PURE__ */ createAnimatedIcon(GamepadStatic, {
  duration: 800,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2400,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      origin: [8, 12],
      run: [
        [0],
        [0.1, 0, 0.9],
        [0.2, 0.8, 0.7],
        [0.3, 1.2],
        [0.5, 1.2],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "", "", "", 0.5],
    },
    {
      parts: [2, 3],
      origin: "center",
      run: [
        [0],
        [0.28],
        [0.38, 0, 0.8, 0, 0.8],
        [0.54, 0, -0.7, 0, 1.15],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      origin: [12, 18],
      run: [
        [0],
        [0.16, -0.6],
        [0.4, -1.6, 0, -3],
        [0.56, 1.7, 0, 5],
        [1],
      ],
      easing: ["cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Gamepad as GamepadIcon };
