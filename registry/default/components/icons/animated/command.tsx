"use client";
// Generated from icons/motion/command.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Command as CommandStatic } from "@/registry/default/components/icons/command";

export const Command = /* @__PURE__ */ createAnimatedIcon(CommandStatic, {
  duration: 450,
  easing: "ease-in-out",
  cycle: 1350,
  tracks: [
    {
      run: [
        [0, 0, 0, -90],
        [0.5, 0, 0, -45, 0.9],
        [1],
      ],
    },
  ],
});
export { Command as CommandIcon };
