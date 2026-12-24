"use client";
// Generated from icons/motion/settings.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Settings as SettingsStatic } from "@/registry/default/components/icons/settings";

export const Settings = /* @__PURE__ */ createAnimatedIcon(SettingsStatic, {
  archetype: "custom",
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      parts: [0],
      run: [
        { transform: "translate(0px, 0px) rotate(-60deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(-75deg) scale(1)", opacity: 1, offset: 0.25 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
    },
  ],
});
export { Settings as SettingsIcon };
