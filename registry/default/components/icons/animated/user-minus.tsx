"use client";
// Generated from icons/motion/user-minus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserMinus as UserMinusStatic } from "@/registry/default/components/icons/user-minus";

export const UserMinus = /* @__PURE__ */ createAnimatedIcon(UserMinusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2],
      run: [
        [0],
        [0.12, 0, 1],
        [0.26, 0, 0.9],
        [0.4, 0, 2],
        [0.6, 0, 1.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [1],
      run: [
        [0],
        [0.05],
        [0.18, -0.9, 0.6],
        [0.3, -0.9, 0.6],
        [0.46, -1.9, 1.4],
        [0.6, -1.9, 1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [9, 21],
      run: [
        [0],
        [0.05],
        [0.18, 0, 0, 0, 1, 0.91],
        [0.3, 0, 0, 0, 1, 0.91],
        [0.46, 0, 0, 0, 1, 0.81],
        [0.6, 0, 0, 0, 1, 0.81],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { UserMinus as UserMinusIcon };
