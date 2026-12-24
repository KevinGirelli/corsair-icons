"use client";
// Generated from icons/motion/play.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Play as PlayStatic } from "@/registry/default/components/icons/play";

export const Play = /* @__PURE__ */ createAnimatedIcon(PlayStatic, {
  archetype: "custom",
  duration: 350,
  easing: "ease-out",
  cycle: 1050,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(0.85)", opacity: 1, offset: 0.4 },
        { transform: "translate(4.1667%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 0.75 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Play as PlayIcon };
