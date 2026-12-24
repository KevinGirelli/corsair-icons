"use client";
// Generated from icons/motion/users.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Users as UsersStatic } from "@/registry/default/components/icons/users";

export const Users = /* @__PURE__ */ createAnimatedIcon(UsersStatic, {
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      parts: [1, 2],
      run: [
        [0],
        [0.275, 1],
        [0.55],
        [1],
      ],
    },
    {
      parts: [0, 3],
      run: [
        [0],
        [0.4],
        [0.7, 0, -1],
        [1],
      ],
    },
  ],
});
export { Users as UsersIcon };
