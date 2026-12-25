"use client";
// Generated from icons/motion/wallpaper.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Wallpaper as WallpaperStatic } from "@/registry/default/components/icons/wallpaper";

export const Wallpaper = /* @__PURE__ */ createAnimatedIcon(WallpaperStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [2, 4],
      origin: [12, 17],
      run: [
        [0],
        [0.22, 0, 0, -6],
        [0.32, 0, 0, -6],
        [0.54, 0, 0, 6],
        [0.64, 0, 0, 6],
        [0.82, 0, 0, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
    {
      parts: [3],
      origin: [12, 17],
      run: [
        [0],
        [0.22, -0.3, 0, -6],
        [0.32, -0.7, 0, -6],
        [0.54, 0.6, 0, 6],
        [0.64, 1.4, 0, 6],
        [0.82, 0.8, 0, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "cubic-bezier(0.45, 0, 0.55, 1)", "", "cubic-bezier(0.3, 0, 0.2, 1)", 0.7],
    },
  ],
});
export { Wallpaper as WallpaperIcon };
