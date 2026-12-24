"use client";
// Generated from icons/motion/settings.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Settings as SettingsStatic } from "@/registry/default/components/icons/settings";

export const Settings = /* @__PURE__ */ createAnimatedIcon(SettingsStatic, {
  duration: 900,
  easing: "cubic-bezier(0.3, 0, 0.2, 1)",
  cycle: 2700,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 12],
      run: [
        [0, 0, 0, -120],
        [0.12, 0, 0, -129],
        [0.32, 0, 0, -53],
        [0.42, 0, 0, -62],
        [0.48, 0, 0, -66],
        [0.66, 0, 0, 8],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.36],
    },
    {
      parts: [1],
      origin: [12, 12],
      run: [
        [0],
        [0.14, 0, 0, 0, 0.78],
        [0.32, 0, 0, 0, 1.14],
        [0.48, 0, 0, 0, 0.8],
        [0.66, 0, 0, 0, 1.18],
        [1],
      ],
      easing: ["", "", "", "", 0.5],
    },
  ],
  still: ["filled"],
  tone: [0],
});
export { Settings as SettingsIcon };
