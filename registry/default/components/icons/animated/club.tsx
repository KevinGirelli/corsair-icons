"use client";
// Generated from icons/motion/club.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Club as ClubStatic } from "@/registry/default/components/icons/club";

export const Club = /* @__PURE__ */ createAnimatedIcon(ClubStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 17.7],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.96, 0.9],
        [0.3, 0, 0, 0, 1.04, 1.03],
        [0.46, 0, 0, -6],
        [0.58, 0, 0, 5],
        [0.76, 0, 0, 0, 1.07, 0.9],
        [0.89, 0, 0, 0, 0.98, 1.04],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.5],
    },
    {
      origin: [12, 22],
      run: [
        [0],
        [0.14, 0, 0.4],
        [0.46, 0, 0, -3],
        [0.58, 0, 0, 3],
        [0.76, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", 0.5],
    },
  ],
});
export { Club as ClubIcon };
