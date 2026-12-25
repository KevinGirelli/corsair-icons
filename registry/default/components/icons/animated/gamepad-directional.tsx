"use client";
// Generated from icons/motion/gamepad-directional.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { GamepadDirectional as GamepadDirectionalStatic } from "@/registry/default/components/icons/gamepad-directional";

export const GamepadDirectional = /* @__PURE__ */ createAnimatedIcon(GamepadDirectionalStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [3],
      run: [
        [0],
        [0.06, 0, -1.4],
        [0.12],
        [0.18, 0, -1.4],
        [0.24],
        [0.68],
        [0.78, 0, 0.8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [0],
      run: [
        [0],
        [0.22],
        [0.29, 0, 1.4],
        [0.35],
        [0.41, 0, 1.4],
        [0.47],
        [0.78, 0, -0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", 0.36],
    },
    {
      parts: [2],
      run: [
        [0],
        [0.44],
        [0.51, -1.4],
        [0.58],
        [0.68],
        [0.78, 0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.55],
        [0.62, 1.4],
        [0.69],
        [0.78, -0.8],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.36],
    },
  ],
});
export { GamepadDirectional as GamepadDirectionalIcon };
