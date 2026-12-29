"use client";
// Generated from icons/motion/server-crash.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ServerCrash as ServerCrashStatic } from "@/registry/default/components/icons/server-crash";

export const ServerCrash = /* @__PURE__ */ createAnimatedIcon(ServerCrashStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 2],
      origin: [2, 10],
      run: [
        [0],
        [0.12, 0, -0.8],
        [0.23],
        [0.35, 0, -1],
        [0.47],
        [0.62, 0, -0.4, -7],
        [0.76, 0, -0.3, -3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1, 3],
      origin: [2, 14],
      run: [
        [0],
        [0.12, 0, 0.4],
        [0.23],
        [0.35, 0, 0.6],
        [0.47],
        [0.62, 0, 0.5, 6],
        [0.76, 0, 0.3, 2.5],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [4],
      origin: [12, 12],
      run: [
        [0],
        [0.12, 0, 0, 0, 1.06],
        [0.23, 0, 0, 0, 0.94],
        [0.35, 0, 0, 0, 1.08],
        [0.47, 0, 0, 0, 0.9],
        [0.62, 0, 0, 5, 1.14],
        [0.76, 0, 0, 0, 1.05],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ServerCrash as ServerCrashIcon };
