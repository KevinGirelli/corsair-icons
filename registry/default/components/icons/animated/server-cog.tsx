"use client";
// Generated from icons/motion/server-cog.json, an animation by hand. Edit that file instead.
import { createAnimatedIcon } from "@/registry/default/components/icons/animated/icon";
import { ServerCog as ServerCogStatic } from "@/registry/default/components/icons/server-cog";

export const ServerCog = /* @__PURE__ */ createAnimatedIcon(ServerCogStatic, {
  duration: 750,
  easing: "cubic-bezier(0.45, 0, 0.55, 1)",
  cycle: 2250,
  rests: true,
  tracks: [
    {
      parts: [0, 1, 2, 3, 4, 5, 10, 11],
      origin: [12, 12],
      run: [
        [0, 0, 0, -90],
        [0.14, 0, 0, -52],
        [0.25, 0, 0, -61],
        [0.35, 0, 0, -50],
        [0.46, 0, 0, -62],
        [0.64, 0, 0, 10],
        [1],
      ],
      easing: ["cubic-bezier(0.2, 0.7, 0.3, 1)", "", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", 0.7],
    },
    {
      parts: [6, 9],
      origin: [12, 6],
      run: [
        [0],
        [0.14],
        [0.25, 0.7, 0, 2],
        [0.35, -0.7, 0, -2],
        [0.46, 0.7, 0.2, 2],
        [0.6, 0, -1.8, -3],
        [0.74, 0, 0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
    {
      parts: [7, 8],
      origin: [12, 18],
      run: [
        [0],
        [0.14],
        [0.25, -0.7, 0, 2],
        [0.35, 0.7, 0, -2],
        [0.46, -0.7, -0.2, 2],
        [0.6, 0, 1.8, -3],
        [0.74, 0, -0.3],
        [1],
      ],
      easing: ["linear", "cubic-bezier(0.45, 0, 0.55, 1)", "", "", "cubic-bezier(0.2, 0.7, 0.3, 1)", "", 0.7],
    },
  ],
});
export { ServerCog as ServerCogIcon };
