"use client";
// Generated from icons/motion/play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Play as PlayStatic } from "@/registry/default/components/icons/play";

export const Play = /* @__PURE__ */ createAnimatedIcon(PlayStatic, {
  duration: 350,
  easing: "ease-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        [0],
        [0.4, 0, 0, 0, 0.85],
        [0.75, 1],
        [1],
      ],
    },
  ],
});
export { Play as PlayIcon };
