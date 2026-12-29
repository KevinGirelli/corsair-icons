"use client";
// Generated from icons/motion/user-round-group.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { UserRoundGroup as UserRoundGroupStatic } from "@/registry/default/components/icons/user-round-group";

export const UserRoundGroup = /* @__PURE__ */ createAnimatedIcon(UserRoundGroupStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [5, 2],
      origin: [5.5, 10.5],
      run: [
        [0],
        [0.15, -0.8, 0, -9],
        [0.26, -0.8, 0, -9],
        [0.46, 0.3, 0, 7],
        [0.6, 0.4, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [4, 1],
      origin: [18.5, 10.5],
      run: [
        [0],
        [0.17, -0.4, 0, -9],
        [0.26, -0.6, 0, -10],
        [0.46, 0.8, 0, 9],
        [0.6, 0.8, 0, 9],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
    {
      parts: [3, 0],
      origin: [12, 21],
      run: [
        [0],
        [0.04],
        [0.2, 0, 0, -9],
        [0.32, 0, 0, -9],
        [0.52, 0, 0, 9],
        [0.64, 0, 0, 9],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { UserRoundGroup as UserRoundGroupIcon };
