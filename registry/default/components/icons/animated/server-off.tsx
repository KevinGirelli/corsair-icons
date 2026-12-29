"use client";
// Generated from icons/motion/server-off.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ServerOff as ServerOffStatic } from "@/registry/default/components/icons/server-off";

export const ServerOff = /* @__PURE__ */ createAnimatedIcon(ServerOffStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1],
      run: [
        [0],
        [0.12, -0.8, -0.8],
        [0.23, 0.2, 0.2],
        [0.35, -1, -1],
        [0.47, 0.3, 0.3],
        [0.62, -1.8, -1.8],
        [0.76, 0.4, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2, 3, 4, 5],
      run: [
        [0],
        [0.12, -0.4, -0.4],
        [0.23, 0.3, 0.3],
        [0.35, -0.5, -0.5],
        [0.47, 0.5, 0.5],
        [0.62, 1, 1],
        [0.76, -0.3, -0.3],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ServerOff as ServerOffIcon };
