"use client";
// Generated from icons/motion/mouse-pointer-ban.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { MousePointerBan as MousePointerBanStatic } from "@/registry/default/components/icons/mouse-pointer-ban";

export const MousePointerBan = /* @__PURE__ */ createAnimatedIcon(MousePointerBanStatic, {
  duration: 850,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2550,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [2, 2],
      run: [
        [0],
        [0.16, 1, 1],
        [0.28, 0.6, 0.6],
        [0.42, 1, 1],
        [0.54, -1.6, -1.6],
        [0.7, -1.4, -1.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.5],
    },
    {
      parts: [1, 2],
      origin: [16, 16],
      run: [
        [0],
        [0.1],
        [0.18, 0, 0, -14],
        [0.27, 0, 0, 14],
        [0.36, 0, 0, -12],
        [0.44, 0.6, 0.6],
        [0.56, -1.4, -1.4],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.5],
    },
  ],
});
export { MousePointerBan as MousePointerBanIcon };
