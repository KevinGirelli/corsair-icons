"use client";
// Generated from icons/motion/fishing-hook.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { FishingHook as FishingHookStatic } from "@/registry/default/components/icons/fishing-hook";

export const FishingHook = /* @__PURE__ */ createAnimatedIcon(FishingHookStatic, {
  duration: 1250,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 3600,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [19, 10],
      run: [
        [0],
        [0.12, 0, 0, 7],
        [0.24, 0, 0, -4],
        [0.37, 0, 0, -1],
        [0.5, 0, 0, 9],
        [0.65, 0, 0, -6],
        [0.82, 0, 0, 2],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
    {
      origin: [22, 7],
      run: [
        [0],
        [0.12, 0, 0, -1],
        [0.24, 0, 0, 2],
        [0.37, 0, 0.3],
        [0.5, 0, 0, -2],
        [0.65, 0, 0.8, 3],
        [0.82, 0, -1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", ""],
    },
  ],
});
export { FishingHook as FishingHookIcon };
