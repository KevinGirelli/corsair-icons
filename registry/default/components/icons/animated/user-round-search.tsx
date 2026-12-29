"use client";
// Generated from icons/motion/user-round-search.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundSearch as UserRoundSearchStatic } from "@/registry/default/components/icons/user-round-search";

export const UserRoundSearch = /* @__PURE__ */ createAnimatedIcon(UserRoundSearchStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [10, 21],
      run: [
        [0],
        [0.12, -1],
        [0.18, -1],
        [0.3, -1.9],
        [0.4, -1.9, 0, 9],
        [0.58, -1.9, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1],
      origin: [10, 21],
      run: [
        [0],
        [0.12, -1],
        [0.18, -1],
        [0.3, -1.9],
        [0.4, -1.9],
        [0.58, -1.9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [2, 3],
      run: [
        [0],
        [0.08],
        [0.2, -1],
        [0.26, -1],
        [0.38, -1.9],
        [0.48, 0.6, 1.2],
        [0.64, 0.6, 1.2],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
  ],
});
export { UserRoundSearch as UserRoundSearchIcon };
