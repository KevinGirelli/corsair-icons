"use client";
// Generated from icons/motion/user-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserSearch as UserSearchStatic } from "@/registry/default/components/icons/user-search";

export const UserSearch = /* @__PURE__ */ createAnimatedIcon(UserSearchStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [2, 3],
      run: [
        [0],
        [0.12, -0.8, 0.5],
        [0.3, -0.8, 0.5],
        [0.42, 0.3, -1.7],
        [0.6, 0.3, -1.7],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [0],
      origin: [10, 11],
      run: [
        [0],
        [0.1],
        [0.3, 0, -1.6],
        [0.48, 0, -1.6],
        [0.66, 0, 1, 0, 1.04, 0.95],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
    {
      parts: [1],
      origin: [3, 21],
      run: [
        [0],
        [0.1],
        [0.3, 0, 0, 0, 1.04, 1.16],
        [0.48, 0, 0, 0, 1.04, 1.16],
        [0.66, 0, 0, 0, 1, 0.86],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", 0.5],
    },
  ],
});
export { UserSearch as UserSearchIcon };
