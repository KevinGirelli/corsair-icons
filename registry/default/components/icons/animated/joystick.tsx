"use client";
// Generated from icons/motion/joystick.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Joystick as JoystickStatic } from "@/registry/default/components/icons/joystick";

export const Joystick = /* @__PURE__ */ createAnimatedIcon(JoystickStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      origin: [12, 15],
      run: [
        [0],
        [0.12, 0, -0.3, -26],
        [0.32, 0, -0.3, 20],
        [0.52, 0, -0.2, -13],
        [0.68, 0, -0.1, 7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", 0.36],
    },
    {
      origin: [12, 21],
      run: [
        [0],
        [0.05],
        [0.16, -1.2, 0, -4],
        [0.36, 0.8, 0, 3],
        [0.56, 0, 0, -2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", 0.5],
    },
  ],
});
export { Joystick as JoystickIcon };
