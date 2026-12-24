"use client";
// Generated from icons/motion/settings.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Settings as SettingsStatic } from "@/registry/default/components/icons/settings";

export const Settings = /* @__PURE__ */ createAnimatedIcon(SettingsStatic, {
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      parts: [0],
      run: [
        [0, 0, 0, -60],
        [0.25, 0, 0, -75],
        [1],
      ],
    },
  ],
  still: ["filled"],
  tone: [0],
});
export { Settings as SettingsIcon };
