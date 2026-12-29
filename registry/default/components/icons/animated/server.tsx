"use client";
// Generated from icons/motion/server.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { Server as ServerStatic } from "@/registry/default/components/icons/server";

export const Server = /* @__PURE__ */ createAnimatedIcon(ServerStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0],
      origin: [12, 6],
      run: [
        [0],
        [0.13, 0, 0, 1.5],
        [0.27, 0, 0, -1.5],
        [0.4, 0, 0, 1.5],
        [0.5],
        [0.6, 0, -1.9, -3],
        [0.73, 0, 0.4],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [2],
      origin: [6, 6],
      run: [
        [0],
        [0.12, 2.5],
        [0.26, -0.4],
        [0.39, 2.5],
        [0.5, 2.3],
        [0.62, 1, -1.8],
        [0.75, 0, 0.6],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [1],
      origin: [12, 18],
      run: [
        [0],
        [0.36],
        [0.48, 0, 1.2],
        [0.58, 0, -0.5],
        [0.72, 0, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [3],
      origin: [6, 18],
      run: [
        [0],
        [0.36],
        [0.48, -0.4, 1.2],
        [0.58, 2, -0.6],
        [0.72, 1, 0.5],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { Server as ServerIcon };
