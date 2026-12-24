"use client";
// Generated from icons/motion/sparkles.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Sparkles as SparklesStatic } from "@/registry/default/components/icons/sparkles";

export const Sparkles = /* @__PURE__ */ createAnimatedIcon(SparklesStatic, {
  archetype: "custom",
  duration: 600,
  easing: "ease-in-out",
  cycle: 1800,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(-90deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(-45deg) scale(0.85)", opacity: 1, offset: 0.35 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.7 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [1, 2],
      origin: [20, 4],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.3 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(0.4)", opacity: 0.4, offset: 0.55 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.8 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
    {
      parts: [3],
      origin: [4, 20],
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 0.5 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(0.4)", opacity: 0.4, offset: 0.75 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Sparkles as SparklesIcon };
