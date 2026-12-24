"use client";
// Generated from icons/motion/touchpad.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Touchpad as TouchpadStatic } from "@/registry/default/components/icons/touchpad";

export const Touchpad = /* @__PURE__ */ createAnimatedIcon(TouchpadStatic, {
  duration: 900,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [12, 9.5],
      run: [
        [0, -5, 0, 0, 0.5, 0.5, 0],
        [0.12, -5],
        [0.5, 3],
        [0.6, 3, 0, 0, 1.5],
        [0.72, 3, 0, 0, 0.5, 0.5, 0],
        [1, -5, 0, 0, 0.5, 0.5, 0],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "steps(1, end)"],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.46],
        [0.514],
        [0.6112, 0, 1.4],
        [0.676, 0, 1.4],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2],
      origin: [12, 20],
      run: [
        [0],
        [0.46],
        [0.514],
        [0.6112, 0, 0, 0, 1, 0.767],
        [0.676, 0, 0, 0, 1, 0.767],
        [1],
      ],
      easing: ["linear", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
  add: [
    [
      "path",
      { d: "M12 9.5h.01", opacity: "0" },
    ],
  ],
});
export { Touchpad as TouchpadIcon };
