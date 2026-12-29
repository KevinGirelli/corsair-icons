"use client";
// Generated from icons/motion/circle-user.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { CircleUser as CircleUserStatic } from "@/registry/default/components/icons/circle-user";

export const CircleUser = /* @__PURE__ */ createAnimatedIcon(CircleUserStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [1],
      origin: [12, 13],
      run: [
        [0],
        [0.13, 0, 0.7, 0, 1.05, 0.9],
        [0.26, -1.2, 0.7, 0, 1.05, 0.9],
        [0.4, 1.2, 0.7, 0, 1.05, 0.9],
        [0.52, 0, 0.7, 0, 1.07, 0.87],
        [0.64, 0, -1.1, 0, 0.95, 1.07],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
    {
      parts: [2],
      origin: [12, 20.662],
      run: [
        [0],
        [0.13, 0, 0, 0, 1, 0.92],
        [0.52, 0, 0, 0, 1, 0.86],
        [0.64, 0, 0, 0, 1, 1.14],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { CircleUser as CircleUserIcon };
