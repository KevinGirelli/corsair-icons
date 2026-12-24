"use client";
// Generated from icons/motion/command.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Command as CommandStatic } from "@/registry/default/components/icons/command";

export const Command = /* @__PURE__ */ createAnimatedIcon(CommandStatic, {
  archetype: "custom",
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      run: [
        { transform: "translate(0%, 0%) rotate(-90deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0%, 0%) rotate(-45deg) scale(0.9)", opacity: 1, offset: 0.5 },
        { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Command as CommandIcon };
