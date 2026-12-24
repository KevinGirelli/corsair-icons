"use client";
// Generated from icons/motion/pause.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Pause as PauseStatic } from "@/registry/default/components/icons/pause";

export const Pause = /* @__PURE__ */ createAnimatedIcon(PauseStatic, {
  archetype: "custom",
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      parts: [1],
      origin: "center",
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1, 0.8)", opacity: 1, offset: 0.3 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.6 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [0],
      origin: "center",
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.4 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1, 0.8)", opacity: 1, offset: 0.7 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Pause as PauseIcon };
