"use client";
// Generated from icons/motion/users.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Users as UsersStatic } from "@/registry/default/components/icons/users";

export const Users = /* @__PURE__ */ createAnimatedIcon(UsersStatic, {
  duration: 650,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 1950,
  rests: true,
  tracks: [
    {
      parts: [3],
      origin: [9, 11],
      run: [
        [0],
        [0.24, 0.9, 0.5],
        [0.5, -1.1, -0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [0],
      origin: [9, 21],
      run: [
        [0],
        [0.05],
        [0.278, 0, 0, 0, 1.03, 0.9],
        [0.525, 0, 0, 0, 0.95, 1.08],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "cubic-bezier(0.3, 0, 0.2, 1)", 0.5],
    },
    {
      parts: [1, 2],
      run: [
        [0],
        [0.2, -2.4, 0, 0, 1, 1, 0],
        [0.3, -3, 0, 0, 1, 1, 0],
        [0.56, 1.1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { Users as UsersIcon };
