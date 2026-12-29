"use client";
// Generated from icons/motion/server-plus.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ServerPlus as ServerPlusStatic } from "@/registry/default/components/icons/server-plus";

export const ServerPlus = /* @__PURE__ */ createAnimatedIcon(ServerPlusStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 5],
      origin: [2, 10],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.01, 1],
        [0.24, 0, -0.4, 0, 0.95, 1],
        [0.35],
        [0.47, 0, -0.6, 0, 0.92, 1],
        [0.58, 0, -0.2, 0, 0.97, 1],
        [0.71, 0, -1.2, 0, 0.88, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [3, 4],
      origin: [2, 14],
      run: [
        [0],
        [0.13, 0, 0, 0, 1.01, 1],
        [0.24, 0, 0.4, 0, 0.95, 1],
        [0.35],
        [0.47, 0, 0.6, 0, 0.92, 1],
        [0.58, 0, 0.2, 0, 0.97, 1],
        [0.71, 0, 1.2, 0, 0.88, 1],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "", 0.7],
    },
    {
      parts: [1, 2],
      origin: [19, 12],
      run: [
        [0],
        [0.12, 0.9],
        [0.23, -0.9, 0, -10],
        [0.35, 0.8],
        [0.46, -1.2, 0, -10],
        [0.58, 0.4],
        [0.7, -1.8, 0, -12],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
  ],
});
export { ServerPlus as ServerPlusIcon };
