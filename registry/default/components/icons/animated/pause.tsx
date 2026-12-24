"use client";
// Generated from icons/motion/pause.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pause as PauseStatic } from "@/registry/default/components/icons/pause";

export const Pause = /* @__PURE__ */ createAnimatedIcon(PauseStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [1],
      origin: "center",
      run: [
        [0],
        [0.3, 0, 0, 0, 1, 0.8],
        [0.6],
        [1],
      ],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        [0],
        [0.4],
        [0.7, 0, 0, 0, 1, 0.8],
        [1],
      ],
    },
  ],
  tone: [0, 1],
});
export { Pause as PauseIcon };
